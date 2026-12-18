#!/usr/bin/env python3
"""Render the bilingual IC design tooling catalog and refresh GitHub metadata.

Only Python's standard library is required. Resource Markdown is the editorial
source; its JSON metadata comment and descriptions are preserved verbatim.
"""

import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlparse
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
METADATA = re.compile(r"<!-- metadata\n(.*?)\n-->", re.S)
MANAGED = re.compile(r"<!-- resource:start -->\n.*?<!-- resource:end -->", re.S)
REPOSITORY = re.compile(r"https://github\.com/([\w.-]+/[\w.-]+)(?:[/#?]|$)")
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
LINK_KINDS = ("repository", "source", "docs", "paper")
ACCESS_ORDER = ("open", "academic", "commercial")

FLOW_DIGITAL = """\
Design entry        Verilog / SystemVerilog / VHDL; generators: Chisel / SpinalHDL / Amaranth
    |
RTL understanding   slang / Surelog+UHDM / Verible / PyVerilog / sv-parser (IR: FIRRTL / CIRCT)
    |
Simulation          Verilator / Icarus Verilog / GHDL + cocotb -- waveforms: GTKWave / wellen
    |
Formal              SymbiYosys / eqy (on Yosys)
    |
Synthesis           Yosys (+ ABC)
    |
Place & route       OpenROAD / ORFS / LibreLane (database: OpenDB)
    |
Timing signoff      OpenSTA
    |
Physical verify     Magic (DRC) / KLayout / netgen (LVS)
    |
GDSII -- needs: sky130 / GF180 / IHP SG13G2 / ASAP7 PDKs
Reference designs   picorv32 -> Ibex -> OpenTitan (small to large)"""

FLOW_DIGITAL_ZH = """\
设计入口      Verilog / SystemVerilog / VHDL; 生成器: Chisel / SpinalHDL / Amaranth
    │
RTL 理解      slang / Surelog+UHDM / Verible / PyVerilog / sv-parser (IR: FIRRTL / CIRCT)
    │
仿真验证      Verilator / Icarus Verilog / GHDL + cocotb ── 波形: GTKWave / wellen
    │
形式验证      SymbiYosys / eqy (基于 Yosys)
    │
综合          Yosys (+ ABC)
    │
物理设计      OpenROAD / ORFS / LibreLane (数据库: OpenDB)
    │
时序签核      OpenSTA
    │
物理验证      Magic (DRC) / KLayout / netgen (LVS)
    │
GDSII ── 依赖: sky130 / GF180 / IHP SG13G2 / ASAP7 PDK
参考设计      picorv32 → Ibex → OpenTitan (由小到大)"""

FLOW_ANALOG = """\
Schematic         Xschem / Virtuoso (commercial)
    |
Netlist sim       ngspice (shared lib / PySpice) / Xyce (batch) / Spectre (commercial)
    |
Methodology       gm/ID lookup tables + Python sweep characterization / sizing
    |
Layout            Magic / KLayout; automation: ALIGN / MAGICAL / BAG
    |
Verify            DRC/LVS (Magic + netgen) / post-layout sim (extraction + ngspice)"""

FLOW_ANALOG_ZH = """\
原理图        Xschem / Virtuoso(商业)
    │
网表仿真      ngspice (共享库/PySpice) / Xyce (批处理) / Spectre(商业)
    │
方法学        gm/ID 查找表 + Python 扫参 characterization / sizing
    │
版图          Magic / KLayout; 自动化: ALIGN / MAGICAL / BAG
    │
验证          DRC/LVS (Magic + netgen) / 后仿 (提取寄生 + ngspice)"""


def load_catalog(root=ROOT):
    """Read and validate every resource file and its bilingual metadata."""
    taxonomy = json.loads((root / "data/taxonomy.json").read_text())
    records = []
    seen = set()
    for path in sorted((root / "resources").glob("*/*.md")):
        if path.parent.name not in taxonomy["directions"]:
            continue
        if path.name in ("README.md", "README_zh.md"):
            continue
        body = path.read_text()
        match = METADATA.search(body)
        if not match:
            raise ValueError(f"Missing metadata: {path}")
        meta = json.loads(match[1])
        rid = meta["id"]
        if not SLUG.fullmatch(rid) or rid in seen:
            raise ValueError(f"Invalid or duplicate resource id: {rid}")
        seen.add(rid)
        direction = meta["direction"]
        if direction not in taxonomy["directions"] or path.relative_to(root).as_posix() != f"resources/{direction}/{rid}.md":
            raise ValueError(f"Resource path does not match metadata: {path}")
        for key in ("tags", "types", "interfaces"):
            values = meta[key]
            if not values or len(set(values)) != len(values) or any(v not in taxonomy[key] for v in values):
                raise ValueError(f"Invalid {key}: {rid}")
        if len(meta["tags"]) < 2:
            raise ValueError(f"At least two tags required: {rid}")
        if meta["access"] not in taxonomy["access"]:
            raise ValueError(f"Invalid access: {rid}")
        if not isinstance(meta["license"], str) or not meta["license"].strip():
            raise ValueError(f"License required: {rid}")
        if len(meta["summary"]) != 2 or any(not isinstance(s, str) or not s.strip() or "\n" in s for s in meta["summary"]):
            raise ValueError(f"Bilingual summaries required: {rid}")
        if not meta["links"]:
            raise ValueError(f"Source link required: {rid}")
        for link in meta["links"]:
            parsed = urlparse(link["url"])
            if parsed.scheme != "https" or not parsed.netloc or link["kind"] not in LINK_KINDS:
                raise ValueError(f"Invalid source link: {rid}")
        if not MANAGED.search(body) or "\n## English\n" not in body or "\n## 简体中文\n" not in body:
            raise ValueError(f"Missing rendered block or bilingual descriptions: {rid}")
        if any(d not in taxonomy["directions"] or d == direction for d in meta["also_in"]):
            raise ValueError(f"Invalid secondary direction: {rid}")
        records.append({"meta": meta, "body": body, "path": path})
    for record in records:
        if any(r not in seen or r == record["meta"]["id"] for r in record["meta"]["related"]):
            raise ValueError(f"Invalid related resource: {record['path']}")
    return taxonomy, records


def repositories(meta):
    """Deduplicate GitHub repo roots appearing in resource links."""
    found = {}
    for link in meta["links"]:
        match = REPOSITORY.match(link["url"])
        if match:
            repo = match[1].removesuffix(".git")
            found.setdefault(repo.lower(), repo)
    return list(found.values())


def refresh_stats(records, cache, fetch=None, now=None):
    """Refresh GitHub snapshots; failures keep previous data and record the attempt."""
    now = now or datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if not token and fetch is None:
        try:
            auth = subprocess.run(
                ["gh", "auth", "token", "--hostname", "github.com"],
                capture_output=True, text=True, timeout=5, check=False,
            )
            if auth.returncode == 0:
                token = auth.stdout.strip()
        except (OSError, subprocess.TimeoutExpired):
            pass

    def fetch_api(repo):
        headers = {"Accept": "application/vnd.github+json", "User-Agent": "awesome-ic-design-tooling-catalog"}
        if token:
            headers["Authorization"] = f"Bearer {token}"
        request = Request(f"https://api.github.com/repos/{repo}", headers=headers)
        for attempt in range(3):
            try:
                with urlopen(request, timeout=20) as response:
                    return json.load(response)
            except HTTPError as exc:
                if exc.code not in (429, 500, 502, 503, 504) or attempt == 2:
                    raise
                time.sleep(attempt + 1)

    fetch = fetch or fetch_api
    all_repos = {repo.lower(): repo for record in records for repo in repositories(record["meta"])}
    updated = {key: value.copy() for key, value in cache.items() if key in all_repos}

    def one(item):
        key, repo = item
        snapshot = updated.get(key, {}).copy()
        try:
            payload = fetch(repo)
            stars = payload["stargazers_count"]
            pushed = payload["pushed_at"]
            if type(stars) is not int or stars < 0:
                raise ValueError("Invalid star count")
            if pushed is not None:
                datetime.fromisoformat(pushed.replace("Z", "+00:00"))
            snapshot = {
                "full_name": payload["full_name"], "stars": stars,
                "pushed_at": pushed, "fetched_at": now,
                "archived": bool(payload.get("archived", False)),
                "last_attempt_at": now, "fetch_error": None,
            }
            return key, snapshot, None
        except HTTPError as exc:
            error = f"HTTP {exc.code}"
        except (URLError, TimeoutError, OSError):
            error = "Network request failed"
        except (KeyError, TypeError, ValueError):
            error = "Invalid API response"
        snapshot.update(last_attempt_at=now, fetch_error=error)
        return key, snapshot, f"{repo}: {error}"

    failures = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        for key, snapshot, error in pool.map(one, sorted(all_repos.items())):
            updated[key] = snapshot
            if error:
                failures.append(error)
    return dict(sorted(updated.items())), failures


def text_pair(en, zh, lang):
    return zh if lang else en


def resource_url(record, prefix=""):
    m = record["meta"]
    return f"{prefix}resources/{m['direction']}/{m['id']}.md"


def table_row(cells):
    return "| " + " | ".join(str(cell).replace("|", r"\|").replace("\n", "<br>") for cell in cells) + " |"


def repo_cells(repo, cache, lang):
    snapshot = cache.get(repo.lower(), {})
    repository = f"[{repo}](https://github.com/{repo})"
    if snapshot.get("fetch_error"):
        repository += "<br>" + text_pair(
            "Refresh failed; previous snapshot" if "stars" in snapshot else "Refresh failed",
            "刷新失败，保留上次快照" if "stars" in snapshot else "刷新失败", lang)
    if snapshot.get("archived"):
        repository += "<br>" + text_pair("Archived", "已归档", lang)
    if "stars" not in snapshot:
        return repository, "—", text_pair("Metadata unavailable", "指标暂不可用", lang)
    pushed = (snapshot.get("pushed_at") or "")[:10] or "—"
    fetched = snapshot["fetched_at"][:10]
    return repository, f"{snapshot['stars']:,}", pushed + "<br>" + text_pair(f"Fetched {fetched}", f"采集 {fetched}", lang)


def entry(record, taxonomy, cache, lang, prefix, cross=False):
    m = record["meta"]
    kind = " / ".join(taxonomy["types"][t][lang] for t in m["types"])
    suffix = text_pair(" · cross-reference", " · 跨方向索引", lang) if cross else ""
    resource = f"**[{m['name']}]({resource_url(record, prefix)})**<br>{m['summary'][lang]}"
    interfaces = " / ".join(taxonomy["interfaces"][i][lang] for i in m["interfaces"])
    labels = " · ".join(f"[{taxonomy['tags'][tag][lang]}]({prefix}resources/tags/{tag}.md)" for tag in m["tags"])
    labels += f"<br>{kind}{suffix}"
    repos = repositories(m)
    sources = []
    docs = next((link for link in m["links"] if link["kind"] == "docs"), None)
    if docs:
        sources.append(f"[{text_pair('Docs', '文档', lang)}]({docs['url']})")
    if not repos:
        sources.append(f"[{text_pair('Source', '原始来源', lang)}]({m['links'][0]['url']})")
    activities = [repo_cells(repo, cache, lang) for repo in repos]
    columns = ["<br><br>".join(f"{i + 1}. {cells[column]}" if len(activities) > 1 else cells[column]
                              for i, cells in enumerate(activities)) or "—" for column in range(3)]
    return table_row([resource, interfaces, m["license"], labels, " · ".join(sources) or "—", *columns])


def grouped(records, taxonomy, cache, lang, prefix, cross_ids=None, heading_level=2):
    """Group by access class, then alphabetical name; tools have no publication month."""
    blocks = []
    for access in ACCESS_ORDER:
        group = sorted((r for r in records if r["meta"]["access"] == access),
                       key=lambda r: r["meta"]["name"].lower())
        if not group:
            continue
        heading = taxonomy["access"][access][lang]
        header = table_row([
            text_pair("Resource / Summary", "资源 / 简介", lang),
            text_pair("Interfaces", "接口", lang),
            "License",
            text_pair("Tags / Type", "标签 / 类型", lang),
            text_pair("Source", "来源", lang),
            text_pair("Repository", "仓库", lang), "Stars",
            text_pair("Last push (UTC)", "最近推送（UTC）", lang),
        ])
        rows = [header, "| --- | --- | --- | --- | --- | --- | ---: | --- |"]
        rows.extend(entry(r, taxonomy, cache, lang, prefix, r["meta"]["id"] in (cross_ids or set())) for r in group)
        blocks.append(f"{'#' * heading_level} {heading}\n\n" + "\n".join(rows))
    return "\n\n".join(blocks)


def render_detail(record, taxonomy, cache, by_id):
    """Update the generated block inside a resource file, keeping editorial text."""
    m = record["meta"]
    nav = "[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)"
    block = [nav + "\n",
             "- **Type / 类型：** " + "; ".join(" / ".join(taxonomy["types"][t]) for t in m["types"]),
             "- **Direction / 方向：** " + " / ".join(taxonomy["directions"][m["direction"]]),
             "- **Interfaces / 接口：** " + "; ".join(" / ".join(taxonomy["interfaces"][i]) for i in m["interfaces"]),
             "- **License / 许可证：** " + m["license"],
             "- **Access / 访问条件：** " + " / ".join(taxonomy["access"][m["access"]]),
             "- **Tags / 标签：** " + " · ".join(f"[{taxonomy['tags'][t][0]} / {taxonomy['tags'][t][1]}](../tags/{t}.md)" for t in m["tags"])]
    block.extend(["", "## Links / 相关链接", ""])
    roles = {"repository": "Repository / 仓库", "source": "Source / 原始来源", "docs": "Documentation / 文档", "paper": "Paper / 论文"}
    for link in m["links"]:
        block.append(f"- **{roles[link['kind']]}：** [{link['label']}]({link['url']})")
    repos = repositories(m)
    if repos:
        block.extend(["", "## Repository activity / 仓库动态", "",
                      "| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |",
                      "| --- | ---: | --- | --- | --- |"])
        for repo in repos:
            s = cache.get(repo.lower(), {})
            stars = f"{s['stars']:,}" if "stars" in s else "—"
            status = "Snapshot / 快照" if "stars" in s else "Unavailable / 暂不可用"
            if s.get("fetch_error"):
                status += "; refresh failed / 刷新失败"
            if s.get("archived"):
                status += "; archived / 已归档"
            block.append(f"| [{repo}](https://github.com/{repo}) | {stars} | {s.get('pushed_at') or '—'} | {s.get('fetched_at', '—')} | {status} |")
        block.extend(["", "Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.",
                      "", "Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。"])
    else:
        block.extend(["", "**Repository / 仓库：** No related public repository link recorded / 暂未记录相关公开仓库链接。"])
    if m["related"]:
        block.extend(["", "## Related resources / 相关资源", ""])
        for rid in m["related"]:
            other = by_id[rid]
            block.append(f"- [{other['meta']['name']}]({resource_url(other, '../../')})")
    replacement = "<!-- resource:start -->\n" + "\n".join(block) + "\n<!-- resource:end -->"
    return MANAGED.sub(lambda _: replacement, record["body"], count=1)


def render_all(taxonomy, records, cache):
    """Generate bilingual landing pages, direction indexes, tag pages and detail blocks."""
    outputs = {}
    by_id = {r["meta"]["id"]: r for r in records}
    generated = "<!-- Generated by scripts/catalog.py; edit resource metadata and descriptions. -->\n\n"
    for record in records:
        outputs[record["path"]] = render_detail(record, taxonomy, cache, by_id)
    for lang, filename in [(0, "README.md"), (1, "README_zh.md")]:
        other = "README_zh.md" if not lang else "README.md"
        language = "简体中文" if not lang else "English"
        home = ["# Awesome IC Design Tooling",
                text_pair(
                    f"[Browse the website](https://fengchuimailang.github.io/awesome-ic-design-tooling/) · [{language}]({other})",
                    f"[打开双语网站](https://fengchuimailang.github.io/awesome-ic-design-tooling/) · [{language}]({other})", lang),
                text_pair(
                    "A curated catalog of **libraries, tools, PDKs and reference designs for building IC design agents**, covering the full digital and analog flow. A resource does not need to use AI to belong here; what matters is whether an agent can understand designs, call tools, check results, or learn from runnable examples.",
                    "面向 **IC 设计 Agent 构建者**的库、工具、PDK 与参考设计目录，覆盖数字与模拟全流程。资源本身无需使用 AI：关键是能否帮助 agent 理解设计、调用工具、检查结果或参考可运行实例。", lang),
                "## " + text_pair("Flow Overview", "流程总览", lang),
                text_pair("Digital flow:", "数字流程：", lang),
                "```\n" + (FLOW_DIGITAL_ZH if lang else FLOW_DIGITAL) + "\n```",
                text_pair("Analog flow:", "模拟流程：", lang),
                "```\n" + (FLOW_ANALOG_ZH if lang else FLOW_ANALOG) + "\n```",
                "## " + text_pair("Browse by Direction", "按方向查找", lang),
                text_pair("Each record has one primary direction, grouped by access class (open source / academic / commercial). Cross-references link to the same detail file.",
                          "每项资源只有一个主要方向，按访问条件（开源 / 学术 / 商业）分组。跨方向条目链接到同一详情文件。", lang)]
        rows = [table_row([text_pair("Direction", "方向", lang), text_pair("Primary resources", "主要资源数", lang)]), "| --- | ---: |"]
        for direction, labels in taxonomy["directions"].items():
            count = sum(r["meta"]["direction"] == direction for r in records)
            rows.append(table_row([f"[{labels[lang]}](resources/{direction}/{filename})", count]))
        home.append("\n".join(rows))
        home.extend(["## " + text_pair("Other Indexes", "其他入口", lang),
                     "\n".join([
                         f"- [{text_pair('Tags', '标签索引', lang)}](resources/tags/{filename})",
                         f"- [{text_pair('Experiment notes', '实验笔记', lang)}](notes/README.md)",
                     ]),
                     "## " + text_pair("Reading the Catalog", "阅读说明", lang),
                     text_pair(
                         "Each entry records how an agent can call the resource: interfaces (CLI / Tcl / Python / C++ / shared library), license, and access conditions. GitHub stars and push times are snapshots refreshed on demand; missing data is not zero, and failed refreshes retain previous snapshots. Counts reflect attention and maintenance activity, not tool quality.",
                         "每个条目记录 agent 的调用方式：接口形态（CLI / Tcl / Python / C++ / 共享库）、许可证与访问条件。GitHub Stars 与推送时间为按需刷新的快照；缺失不视为零，刷新失败保留旧快照。计数反映关注度与维护活跃度，不作为工具质量评分。", lang),
                     "## " + text_pair("Curation Principles", "整理原则", lang),
                     "\n".join(text_pair([
                         "- Link primary projects, docs, papers, or product pages; describe concrete capabilities and interfaces.",
                         "- Verify license, maintenance status, and platform limits before recording them; attribute performance claims to their source.",
                         "- Research code and half-finished projects are welcome with maturity notes; personal experiment results belong in notes/, not entry descriptions.",
                         "- Inclusion is a pointer for discovery, not an endorsement or a guarantee of quality, safety, or reproducibility.",
                     ], [
                         "- 链接原始项目、文档、论文或产品页面，描述具体能力与接口。",
                         "- license、维护状态、平台限制核实后再记录；性能声明归因于来源。",
                         "- 允许收录研究代码与半成品，但备注成熟度；个人实验结论写进 notes/ 而非条目描述。",
                         "- 收录仅为发现资源，不代表背书，也不保证质量、安全性或可复现性。",
                     ], lang)),
                     "## " + text_pair("Contributing", "如何贡献", lang),
                     text_pair("See the [contribution guide](CONTRIBUTING.md). Keep English and Simplified Chinese content aligned.",
                               "请参阅[贡献指南](CONTRIBUTING.md)，并保持中英文内容对应。", lang),
                     "## " + text_pair("License", "许可", lang),
                     text_pair("Original repository content uses the [MIT License](LICENSE). Linked resources retain their own terms.",
                               "本仓库原创内容采用 [MIT License](LICENSE)；所链接资源遵循其各自条款。", lang)])
        outputs[ROOT / filename] = generated + "\n\n".join(home) + "\n"

        for direction, labels in taxonomy["directions"].items():
            subset = [r for r in records if r["meta"]["direction"] == direction or direction in r["meta"]["also_in"]]
            cross_ids = {r["meta"]["id"] for r in subset if r["meta"]["direction"] != direction}
            title = f"# {labels[lang]}"
            nav = f"[{text_pair('Home', '首页', lang)}](../../{filename}) · [{language}]({other}) · [{text_pair('Tags', '标签', lang)}](../tags/{filename})"
            note = text_pair("Grouped by access class, then alphabetical. Cross-references share the original record; repository activity does not affect ordering.",
                             "按访问条件分组，组内按名称排序。跨方向索引共用原始详情；仓库动态不影响排序。", lang)
            parts = [title, nav, note]
            if subset:
                parts.append(grouped(subset, taxonomy, cache, lang, "../../", cross_ids))
            else:
                parts.append(text_pair("No resources recorded yet. Suggestions welcome via the contribution guide.",
                                       "暂未收录资源，欢迎按贡献指南推荐。", lang))
            outputs[ROOT / "resources" / direction / filename] = generated + "\n\n".join(parts) + "\n"

        tagrows = [table_row([text_pair("Tag", "标签", lang), text_pair("Resources", "资源数", lang)]), "| --- | ---: |"]
        for tag, labels in taxonomy["tags"].items():
            subset = [r for r in records if tag in r["meta"]["tags"]]
            if subset:
                tagrows.append(table_row([f"[{labels[lang]}]({tag}.md)", len(subset)]))
        outputs[ROOT / "resources" / "tags" / filename] = generated + f"# {text_pair('Tag Index', '标签索引', lang)}\n\n[{text_pair('Home', '首页', lang)}](../../{filename}) · [{language}]({other})\n\n" + "\n".join(tagrows) + "\n"
    for tag, labels in taxonomy["tags"].items():
        subset = [r for r in records if tag in r["meta"]["tags"]]
        if subset:
            body = generated + f"# {labels[0]} / {labels[1]}\n\n[English index](README.md) · [中文索引](README_zh.md)\n\n"
            body += "| Resource / 资源 | Direction / 方向 | Interfaces / 接口 | License |\n| --- | --- | --- | --- |\n"
            for r in sorted(subset, key=lambda r: r["meta"]["name"].lower()):
                m = r["meta"]
                interfaces = " / ".join(taxonomy["interfaces"][i][0] for i in m["interfaces"])
                body += f"| [{m['name']}]({resource_url(r, '../../')}) | {' / '.join(taxonomy['directions'][m['direction']])} | {interfaces} | {m['license']} |\n"
            outputs[ROOT / "resources" / "tags" / (tag + ".md")] = body
    return outputs


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--refresh", action="store_true", help="Fetch public GitHub repository metadata, then render")
    mode.add_argument("--check", action="store_true", help="Check metadata and generated content without changing files or accessing the network")
    args = parser.parse_args()
    taxonomy, records = load_catalog()
    stats_path = ROOT / "data/repo-stats.json"
    cache = json.loads(stats_path.read_text()) if stats_path.exists() else {}
    failures = []
    if args.refresh:
        cache, failures = refresh_stats(records, cache)
        stats_path.write_text(json.dumps(cache, ensure_ascii=False, indent=2) + "\n")
        for failure in failures:
            print(f"Warning: {failure}", file=sys.stderr)
    outputs = render_all(taxonomy, records, cache)
    stale = []
    for path, content in outputs.items():
        if not path.exists() or path.read_text() != content:
            stale.append(str(path.relative_to(ROOT)))
            if not args.check:
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(content)
    if args.check and stale:
        print("Generated content is out of date:\n" + "\n".join(stale), file=sys.stderr)
        return 1
    available = sum("stars" in snapshot for snapshot in cache.values())
    print(f"Validated {len(records)} resources; {'checked' if args.check else 'rendered'} {len(outputs)} Markdown files; {available}/{len(cache)} repository snapshots available.")
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
