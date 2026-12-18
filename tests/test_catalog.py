import json
from pathlib import Path
import re
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

import catalog


class CatalogTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.taxonomy, cls.records = catalog.load_catalog()
        cls.cache = json.loads((ROOT / "data/repo-stats.json").read_text())

    def test_records_loaded(self):
        self.assertGreaterEqual(len(self.records), 40)

    def test_render_is_up_to_date(self):
        outputs = catalog.render_all(self.taxonomy, self.records, self.cache)
        stale = [str(p.relative_to(ROOT)) for p, content in outputs.items()
                 if not p.exists() or p.read_text() != content]
        self.assertEqual(stale, [], "Generated content out of date; run scripts/catalog.py")

    def test_local_links_resolve(self):
        pattern = re.compile(r"\]\(([^)#\s]+\.md)\)")
        missing = []
        for path in [ROOT / "README.md", ROOT / "README_zh.md", *ROOT.glob("resources/**/*.md"), *ROOT.glob("notes/*.md")]:
            for target in pattern.findall(path.read_text()):
                if target.startswith("http"):
                    continue
                if not (path.parent / target).resolve().exists():
                    missing.append(f"{path.relative_to(ROOT)} -> {target}")
        self.assertEqual(missing, [])

    def test_refresh_keeps_snapshot_on_failure(self):
        def failing_fetch(repo):
            raise OSError("offline")

        record = self.records[0]
        repo = catalog.repositories(record["meta"])[0]
        seed = {repo.lower(): {"full_name": repo, "stars": 1, "pushed_at": "2026-01-01T00:00:00Z",
                               "fetched_at": "2026-01-01T00:00:00Z", "archived": False}}
        updated, failures = catalog.refresh_stats([record], seed, fetch=failing_fetch, now="2026-02-01T00:00:00Z")
        self.assertEqual(updated[repo.lower()]["stars"], 1)
        self.assertEqual(updated[repo.lower()]["fetch_error"], "Network request failed")
        self.assertTrue(failures)

    def test_invalid_metadata_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "data").mkdir()
            (root / "data/taxonomy.json").write_text(json.dumps(self.taxonomy))
            direction = next(iter(self.taxonomy["directions"]))
            resource_dir = root / "resources" / direction
            resource_dir.mkdir(parents=True)
            meta = {
                "id": "bad-resource", "title": "Bad", "name": "Bad", "direction": direction,
                "tags": ["rtl"], "types": ["tool"], "interfaces": ["cli"],
                "license": "MIT", "access": "open",
                "links": [{"label": "repo", "url": "https://github.com/a/b", "kind": "repository"}],
                "related": [], "also_in": [], "summary": ["en", "zh"],
            }
            body = f"# Bad\n\n<!-- metadata\n{json.dumps(meta)}\n-->\n\n<!-- resource:start -->\n<!-- resource:end -->\n\n## English\n\nx\n\n## 简体中文\n\nx\n"
            (resource_dir / "bad-resource.md").write_text(body)
            with self.assertRaises(ValueError):
                catalog.load_catalog(root)


if __name__ == "__main__":
    unittest.main()
