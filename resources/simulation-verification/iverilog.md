# Icarus Verilog — event-driven Verilog simulator

<!-- metadata
{
  "id": "iverilog",
  "title": "Icarus Verilog — event-driven Verilog simulator",
  "name": "Icarus Verilog",
  "direction": "simulation-verification",
  "tags": [
    "simulation",
    "rtl"
  ],
  "types": [
    "tool"
  ],
  "interfaces": [
    "cli"
  ],
  "license": "GPL-2.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/steveicarus/iverilog",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://steveicarus.github.io/iverilog/",
      "kind": "docs"
    }
  ],
  "related": [
    "verilator",
    "cocotb"
  ],
  "also_in": [],
  "summary": [
    "Event-driven Verilog simulator with delay and behavioral modeling; a common cocotb backend.",
    "事件驱动 Verilog 仿真器，支持延迟与行为级建模；cocotb 常用后端。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具
- **Direction / 方向：** Simulation, Verification and Formal / 仿真、验证与形式化
- **Interfaces / 接口：** CLI / 命令行
- **License / 许可证：** GPL-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Simulation / 仿真](../tags/simulation.md) · [RTL / RTL](../tags/rtl.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/steveicarus/iverilog)
- **Documentation / 文档：** [Documentation](https://steveicarus.github.io/iverilog/)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [steveicarus/iverilog](https://github.com/steveicarus/iverilog) | 3,804 | 2026-12-18T19:48:15Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Verilator](../../resources/simulation-verification/verilator.md)
- [cocotb](../../resources/simulation-verification/cocotb.md)
<!-- resource:end -->

## English

Icarus Verilog compiles Verilog with iverilog and runs it with vvp, supporting delays, events and behavioral constructs that Verilator omits. Slower than Verilator but convenient for quick testbench runs and cocotb experiments. SystemVerilog support is partial.

## 简体中文

Icarus Verilog 用 iverilog 编译、vvp 运行，支持 Verilator 省略的延迟、事件与行为级结构。比 Verilator 慢，但适合快速 testbench 运行和 cocotb 实验。SystemVerilog 支持不完整。
