# VexRiscv — FPGA-friendly RISC-V CPU in SpinalHDL

<!-- metadata
{
  "id": "vexriscv",
  "title": "VexRiscv — FPGA-friendly RISC-V CPU in SpinalHDL",
  "name": "VexRiscv",
  "direction": "reference-designs",
  "tags": [
    "reference-design",
    "risc-v",
    "rtl"
  ],
  "types": [
    "design"
  ],
  "interfaces": [
    "data"
  ],
  "license": "MIT",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/SpinalHDL/VexRiscv",
      "kind": "repository"
    }
  ],
  "related": [
    "spinalhdl",
    "ibex"
  ],
  "also_in": [],
  "summary": [
    "Configurable FPGA-friendly 32-bit RISC-V CPU written in SpinalHDL; a generator-based design example.",
    "SpinalHDL 编写的可配置 FPGA 友好 32 位 RISC-V CPU；生成器式设计范例。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Reference design / 参考设计
- **Direction / 方向：** Reference Designs / 参考设计
- **Interfaces / 接口：** Data / files / 数据 / 文件
- **License / 许可证：** MIT
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Reference design / 参考设计](../tags/reference-design.md) · [RISC-V / RISC-V](../tags/risc-v.md) · [RTL / RTL](../tags/rtl.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/SpinalHDL/VexRiscv)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [SpinalHDL/VexRiscv](https://github.com/SpinalHDL/VexRiscv) | 3,322 | 2026-10-13T06:45:57Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [SpinalHDL](../../resources/hdl-languages/spinalhdl.md)
- [Ibex](../../resources/reference-designs/ibex.md)
<!-- resource:end -->

## English

VexRiscv is a 32-bit RISC-V (RV32IMC) CPU built from a plugin-based pipeline in SpinalHDL, configurable from tiny microcontrollers to Linux-capable cores. It demonstrates generator-style design in practice and emits readable Verilog, making it a good mid-size reference for agents exploring HDL generators.

## 简体中文

VexRiscv 是用 SpinalHDL 插件化流水线构建的 32 位 RISC-V（RV32IMC）CPU，可配置为极小 MCU 到可跑 Linux 的核。它展示了生成器式设计的实际形态，输出可读 Verilog，是 agent 探索 HDL 生成器的合适中等规模参考。
