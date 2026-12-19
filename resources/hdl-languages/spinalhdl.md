# SpinalHDL — Scala-based HDL

<!-- metadata
{
  "id": "spinalhdl",
  "title": "SpinalHDL — Scala-based HDL",
  "name": "SpinalHDL",
  "direction": "hdl-languages",
  "tags": [
    "hdl-generator",
    "rtl"
  ],
  "types": [
    "language",
    "framework"
  ],
  "interfaces": [
    "scala"
  ],
  "license": "LGPL (core) / MIT (lib)",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/SpinalHDL/SpinalHDL",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://spinalhdl.github.io/SpinalDoc-RTD/",
      "kind": "docs"
    }
  ],
  "related": [
    "chisel",
    "vexriscv"
  ],
  "also_in": [],
  "summary": [
    "Scala-based HDL emitting readable Verilog/VHDL; VexRiscv is written in it.",
    "Scala HDL，输出可读性好的 Verilog/VHDL；VexRiscv 即用它编写。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** HDL language / HDL 语言; Flow framework / 流程框架
- **Direction / 方向：** HDL Languages and Generators / HDL 语言与生成器
- **Interfaces / 接口：** Scala / Scala
- **License / 许可证：** LGPL (core) / MIT (lib)
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [HDL generator / HDL 生成器](../tags/hdl-generator.md) · [RTL / RTL](../tags/rtl.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/SpinalHDL/SpinalHDL)
- **Documentation / 文档：** [Documentation](https://spinalhdl.github.io/SpinalDoc-RTD/)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [SpinalHDL/SpinalHDL](https://github.com/SpinalHDL/SpinalHDL) | 2,071 | 2026-12-18T00:22:57Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Chisel](../../resources/hdl-languages/chisel.md)
- [VexRiscv](../../resources/reference-designs/vexriscv.md)
<!-- resource:end -->

## English

SpinalHDL describes hardware in Scala without introducing new semantics: it elaborates to plain, readable Verilog or VHDL that downstream tools consume directly. Compared with Chisel it keeps the generated netlist closer to hand-written RTL, which simplifies agent debugging of emitted code. VexRiscv is its flagship example.

## 简体中文

SpinalHDL 用 Scala 描述硬件但不引入新语义：elaborate 输出普通、可读的 Verilog/VHDL，下游工具直接消费。相比 Chisel，生成的网表更接近手写 RTL，便于 agent 调试输出代码。VexRiscv 是其代表案例。
