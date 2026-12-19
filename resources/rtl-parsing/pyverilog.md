# PyVerilog — Verilog parser and analyzer in Python

<!-- metadata
{
  "id": "pyverilog",
  "title": "PyVerilog — Verilog parser and analyzer in Python",
  "name": "PyVerilog",
  "direction": "rtl-parsing",
  "tags": [
    "rtl",
    "parsing"
  ],
  "types": [
    "library"
  ],
  "interfaces": [
    "python"
  ],
  "license": "Apache-2.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/PyHDI/Pyverilog",
      "kind": "repository"
    }
  ],
  "related": [],
  "also_in": [],
  "summary": [
    "Pure-Python Verilog parser with dataflow and control-flow analysis; limited SystemVerilog support.",
    "纯 Python 的 Verilog 解析与数据流/控制流分析库；SystemVerilog 支持有限。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Library / 库
- **Direction / 方向：** RTL Understanding and Parsing / RTL 理解与解析
- **Interfaces / 接口：** Python / Python
- **License / 许可证：** Apache-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [RTL / RTL](../tags/rtl.md) · [Parsing / elaboration / 解析 / elaboration](../tags/parsing.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/PyHDI/Pyverilog)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [PyHDI/Pyverilog](https://github.com/PyHDI/Pyverilog) | 802 | 2024-06-15T15:44:30Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。
<!-- resource:end -->

## English

PyVerilog parses Verilog-2001 into an AST and offers signal-level dataflow and control-flow analysis, useful for quick programmatic inspection inside Python agents. It is a research project with limited SystemVerilog coverage and modest maintenance; prefer slang or Surelog for full SV designs.

## 简体中文

PyVerilog 将 Verilog-2001 解析为 AST，并提供信号级数据流与控制流分析，适合在 Python agent 内做快速程序化检查。它是研究项目，SystemVerilog 覆盖有限、维护一般；完整 SV 设计建议用 slang 或 Surelog。
