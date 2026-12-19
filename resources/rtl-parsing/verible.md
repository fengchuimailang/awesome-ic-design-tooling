# Verible — SystemVerilog developer tools

<!-- metadata
{
  "id": "verible",
  "title": "Verible — SystemVerilog developer tools",
  "name": "Verible",
  "direction": "rtl-parsing",
  "tags": [
    "rtl",
    "parsing",
    "lint"
  ],
  "types": [
    "tool"
  ],
  "interfaces": [
    "cli"
  ],
  "license": "Apache-2.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/chipsalliance/verible",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://chipsalliance.github.io/verible/",
      "kind": "docs"
    }
  ],
  "related": [
    "slang"
  ],
  "also_in": [],
  "summary": [
    "Suite of SystemVerilog developer tools: formatter, linter, syntax-tree extraction and indexing.",
    "SystemVerilog 开发者工具套件：格式化、lint、语法树提取与索引。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具
- **Direction / 方向：** RTL Understanding and Parsing / RTL 理解与解析
- **Interfaces / 接口：** CLI / 命令行
- **License / 许可证：** Apache-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [RTL / RTL](../tags/rtl.md) · [Parsing / elaboration / 解析 / elaboration](../tags/parsing.md) · [Lint / formatting / Lint / 格式化](../tags/lint.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/chipsalliance/verible)
- **Documentation / 文档：** [Documentation](https://chipsalliance.github.io/verible/)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [chipsalliance/verible](https://github.com/chipsalliance/verible) | 1,996 | 2026-12-10T12:36:38Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [slang](../../resources/rtl-parsing/slang.md)
<!-- resource:end -->

## English

Verible provides independent CLI subcommands for formatting, style linting, lexical/syntax analysis and symbol indexing. Each tool has scriptable text or structured output, which makes it easy for agents to check and normalize generated RTL in a feedback loop. It is a developer-tool suite, not a simulator or elaborator.

## 简体中文

Verible 提供相互独立的 CLI 子命令：格式化、风格 lint、词法/语法分析与符号索引。各工具输出可脚本化的文本或结构化结果，适合 agent 在反馈回路中检查和规范化生成的 RTL。它是开发者工具套件，不是仿真器或 elaborator。
