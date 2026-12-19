# slang — SystemVerilog compiler and language services

<!-- metadata
{
  "id": "slang",
  "title": "slang — SystemVerilog compiler and language services",
  "name": "slang",
  "direction": "rtl-parsing",
  "tags": [
    "rtl",
    "parsing",
    "lint"
  ],
  "types": [
    "library",
    "tool"
  ],
  "interfaces": [
    "cli",
    "cpp",
    "python"
  ],
  "license": "MIT",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/MikePopoloski/slang",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://sv-lang.com",
      "kind": "docs"
    }
  ],
  "related": [
    "surelog",
    "verible"
  ],
  "also_in": [],
  "summary": [
    "Full SystemVerilog parsing and elaboration library with CLI, C++ and Python (pyslang) interfaces.",
    "完整的 SystemVerilog 解析与 elaboration 库，提供 CLI、C++ 和 Python（pyslang）接口。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Library / 库; Tool / 工具
- **Direction / 方向：** RTL Understanding and Parsing / RTL 理解与解析
- **Interfaces / 接口：** CLI / 命令行; C++ / C++; Python / Python
- **License / 许可证：** MIT
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [RTL / RTL](../tags/rtl.md) · [Parsing / elaboration / 解析 / elaboration](../tags/parsing.md) · [Lint / formatting / Lint / 格式化](../tags/lint.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/MikePopoloski/slang)
- **Documentation / 文档：** [Documentation](https://sv-lang.com)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [MikePopoloski/slang](https://github.com/MikePopoloski/slang) | 1,203 | 2026-12-18T16:22:40Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Surelog + UHDM](../../resources/rtl-parsing/surelog.md)
- [Verible](../../resources/rtl-parsing/verible.md)
<!-- resource:end -->

## English

slang implements IEEE 1800-2017 SystemVerilog parsing, elaboration and semantic analysis, and is among the most complete open-source front ends. It ships a compiler-style CLI for syntax checking and lint, a C++ API for AST-level analysis, and Python bindings published as pyslang on PyPI. Agents can use it to turn RTL into structured syntax trees and diagnostics without running a simulator. It does not simulate or synthesize designs.

## 简体中文

slang 实现 IEEE 1800-2017 SystemVerilog 的解析、elaboration 与语义分析，是最完整的开源前端之一。提供编译器风格 CLI（语法检查/lint）、C++ API（AST 级分析）以及 PyPI 上的 Python 绑定 pyslang。Agent 可用它把 RTL 变成结构化语法树和诊断信息，无需运行仿真器。它不做仿真或综合。
