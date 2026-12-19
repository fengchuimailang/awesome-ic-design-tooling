# Chisel — a modern hardware design language

<!-- metadata
{
  "id": "chisel",
  "title": "Chisel — a modern hardware design language",
  "name": "Chisel",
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
    "scala",
    "cli"
  ],
  "license": "Apache-2.0",
  "access": "open",
  "links": [
    {
      "label": "Chisel repository",
      "url": "https://github.com/chipsalliance/chisel",
      "kind": "repository"
    },
    {
      "label": "FIRRTL repository (archived)",
      "url": "https://github.com/chipsalliance/firrtl",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://www.chisel-lang.org",
      "kind": "docs"
    }
  ],
  "related": [
    "spinalhdl",
    "amaranth",
    "circt",
    "xiangshan"
  ],
  "also_in": [],
  "summary": [
    "Scala-embedded HDL behind Rocket/BOOM/XiangShan; elaborates to FIRRTL then Verilog.",
    "Scala 嵌入式 HDL，Rocket/BOOM/香山的基础；elaborate 为 FIRRTL 再转 Verilog。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** HDL language / HDL 语言; Flow framework / 流程框架
- **Direction / 方向：** HDL Languages and Generators / HDL 语言与生成器
- **Interfaces / 接口：** Scala / Scala; CLI / 命令行
- **License / 许可证：** Apache-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [HDL generator / HDL 生成器](../tags/hdl-generator.md) · [RTL / RTL](../tags/rtl.md)

## Links / 相关链接

- **Repository / 仓库：** [Chisel repository](https://github.com/chipsalliance/chisel)
- **Repository / 仓库：** [FIRRTL repository (archived)](https://github.com/chipsalliance/firrtl)
- **Documentation / 文档：** [Documentation](https://www.chisel-lang.org)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [chipsalliance/chisel](https://github.com/chipsalliance/chisel) | 4,855 | 2026-12-18T19:35:49Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |
| [chipsalliance/firrtl](https://github.com/chipsalliance/firrtl) | 748 | 2024-08-20T18:13:34Z | 2026-12-19T00:23:13Z | Snapshot / 快照; archived / 已归档 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [SpinalHDL](../../resources/hdl-languages/spinalhdl.md)
- [Amaranth](../../resources/hdl-languages/amaranth.md)
- [CIRCT](../../resources/hdl-languages/circt.md)
- [XiangShan (香山)](../../resources/reference-designs/xiangshan.md)
<!-- resource:end -->

## English

Chisel embeds hardware construction in Scala with parameterized generators, type-safe interfaces and FIRRTL as its intermediate representation before Verilog emission. It powers the Berkeley RISC-V ecosystem (Rocket, BOOM) and XiangShan. The standalone FIRRTL repository is archived; FIRRTL development continues inside CIRCT. For agents, Chisel designs are programs: generation and transformation happen at the Scala/IR level.

## 简体中文

Chisel 将硬件构造嵌入 Scala，提供参数化生成器、类型安全接口，经 FIRRTL 中间表示输出 Verilog。它支撑 Berkeley RISC-V 生态（Rocket、BOOM）与香山。独立 FIRRTL 仓库已归档，开发转入 CIRCT。对 agent 而言 Chisel 设计就是程序：生成与变换发生在 Scala/IR 层。
