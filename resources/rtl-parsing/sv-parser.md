# sv-parser — IEEE 1800-2017 SystemVerilog parser in Rust

<!-- metadata
{
  "id": "sv-parser",
  "title": "sv-parser — IEEE 1800-2017 SystemVerilog parser in Rust",
  "name": "sv-parser",
  "direction": "rtl-parsing",
  "tags": [
    "rtl",
    "parsing"
  ],
  "types": [
    "library"
  ],
  "interfaces": [
    "rust",
    "python"
  ],
  "license": "MIT / Apache-2.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/dalance/sv-parser",
      "kind": "repository"
    }
  ],
  "related": [
    "slang"
  ],
  "also_in": [],
  "summary": [
    "IEEE 1800-2017 compliant SystemVerilog parser library in Rust with Python bindings.",
    "Rust 实现的 IEEE 1800-2017 全兼容 SystemVerilog 解析库，带 Python 绑定。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Library / 库
- **Direction / 方向：** RTL Understanding and Parsing / RTL 理解与解析
- **Interfaces / 接口：** Rust / Rust; Python / Python
- **License / 许可证：** MIT / Apache-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [RTL / RTL](../tags/rtl.md) · [Parsing / elaboration / 解析 / elaboration](../tags/parsing.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/dalance/sv-parser)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [dalance/sv-parser](https://github.com/dalance/sv-parser) | 482 | 2026-06-10T01:05:59Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [slang](../../resources/rtl-parsing/slang.md)
<!-- resource:end -->

## English

sv-parser is a lightweight, standards-compliant SV parser suitable when an agent only needs syntax trees without full elaboration. Rust core with Python bindings keeps integration simple; it does not provide semantic analysis or lint rules.

## 简体中文

sv-parser 是轻量、标准兼容的 SV 解析器，适合 agent 只需要语法树、不需要完整 elaboration 的场景。Rust 内核加 Python 绑定，集成简单；不提供语义分析或 lint 规则。
