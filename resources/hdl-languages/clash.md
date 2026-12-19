# Clash — Haskell to VHDL/Verilog/SystemVerilog compiler

<!-- metadata
{
  "id": "clash",
  "title": "Clash — Haskell to VHDL/Verilog/SystemVerilog compiler",
  "name": "Clash",
  "direction": "hdl-languages",
  "tags": [
    "hdl-generator",
    "rtl"
  ],
  "types": [
    "language",
    "tool"
  ],
  "interfaces": [
    "haskell",
    "cli"
  ],
  "license": "BSD-3-Clause",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/clash-lang/clash-compiler",
      "kind": "repository"
    }
  ],
  "related": [
    "bluespec"
  ],
  "also_in": [],
  "summary": [
    "Functional hardware compiler: maps Haskell functions to synchronous circuits.",
    "函数式硬件编译器：把 Haskell 函数映射为同步电路。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** HDL language / HDL 语言; Tool / 工具
- **Direction / 方向：** HDL Languages and Generators / HDL 语言与生成器
- **Interfaces / 接口：** Haskell / Haskell; CLI / 命令行
- **License / 许可证：** BSD-3-Clause
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [HDL generator / HDL 生成器](../tags/hdl-generator.md) · [RTL / RTL](../tags/rtl.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/clash-lang/clash-compiler)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [clash-lang/clash-compiler](https://github.com/clash-lang/clash-compiler) | 1,644 | 2026-12-17T20:22:17Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Bluespec (bsc)](../../resources/hdl-languages/bluespec.md)
<!-- resource:end -->

## English

Clash compiles a functional subset of Haskell to VHDL, Verilog or SystemVerilog, treating circuits as pure functions over signals with implicit clock/state. It suits DSP-style and dataflow designs and offers a reusable IP library (clash-cores). Research-grade tooling with an active community.

## 简体中文

Clash 将 Haskell 的函数式子集编译为 VHDL/Verilog/SystemVerilog，把电路视为信号上的纯函数（隐式时钟/状态）。适合 DSP 与数据流类设计，提供可复用 IP 库（clash-cores）。研究级工具，社区活跃。
