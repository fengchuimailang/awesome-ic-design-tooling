# Surelog — SV/VHDL parser with the UHDM object model

<!-- metadata
{
  "id": "surelog",
  "title": "Surelog — SV/VHDL parser with the UHDM object model",
  "name": "Surelog + UHDM",
  "direction": "rtl-parsing",
  "tags": [
    "rtl",
    "parsing"
  ],
  "types": [
    "tool",
    "library"
  ],
  "interfaces": [
    "cli",
    "cpp",
    "python"
  ],
  "license": "Apache-2.0",
  "access": "open",
  "links": [
    {
      "label": "Surelog repository",
      "url": "https://github.com/chipsalliance/Surelog",
      "kind": "repository"
    },
    {
      "label": "UHDM repository",
      "url": "https://github.com/chipsalliance/UHDM",
      "kind": "repository"
    }
  ],
  "related": [
    "slang"
  ],
  "also_in": [],
  "summary": [
    "SV-2023 / VHDL-2019 preprocessor, parser and elaborator producing the VPI-compatible UHDM object model.",
    "SV-2023 / VHDL-2019 预处理、解析与 elaboration 工具，输出 VPI 兼容的 UHDM 标准化对象模型。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具; Library / 库
- **Direction / 方向：** RTL Understanding and Parsing / RTL 理解与解析
- **Interfaces / 接口：** CLI / 命令行; C++ / C++; Python / Python
- **License / 许可证：** Apache-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [RTL / RTL](../tags/rtl.md) · [Parsing / elaboration / 解析 / elaboration](../tags/parsing.md)

## Links / 相关链接

- **Repository / 仓库：** [Surelog repository](https://github.com/chipsalliance/Surelog)
- **Repository / 仓库：** [UHDM repository](https://github.com/chipsalliance/UHDM)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [chipsalliance/Surelog](https://github.com/chipsalliance/Surelog) | 485 | 2026-12-19T00:15:26Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |
| [chipsalliance/UHDM](https://github.com/chipsalliance/UHDM) | 272 | 2026-12-18T11:28:27Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [slang](../../resources/rtl-parsing/slang.md)
<!-- resource:end -->

## English

Surelog parses and elaborates SystemVerilog (and VHDL via plugins) and writes UHDM, a standardized, VPI-compatible object model shared across Chips Alliance tools. Choose it when an agent needs a fully elaborated design database rather than a raw syntax tree. Heavier than slang; Python access is available through the UHDM bindings.

## 简体中文

Surelog 解析并 elaborate SystemVerilog（VHDL 经插件支持），输出 UHDM——Chips Alliance 工具间共享的 VPI 兼容标准化对象模型。当 agent 需要完整 elaborated 设计数据库而非原始语法树时选它。比 slang 重；Python 访问经 UHDM 绑定提供。
