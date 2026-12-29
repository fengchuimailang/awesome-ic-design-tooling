# PicoSoC — a simple example SoC using PicoRV32

<!-- metadata
{
  "id": "picosoc",
  "title": "PicoSoC — a simple example SoC using PicoRV32",
  "name": "PicoSoC",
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
  "license": "ISC",
  "access": "open",
  "links": [
    {
      "label": "PicoSoC directory in the picorv32 repository",
      "url": "https://github.com/YosysHQ/picorv32/tree/main/picosoc",
      "kind": "repository"
    }
  ],
  "related": [
    "picorv32",
    "yosys"
  ],
  "also_in": [],
  "summary": [
    "Minimal PicoRV32 SoC executing code directly from SPI flash (XIP via spimemio), with UART, firmware and iCE40 board examples.",
    "最小 PicoRV32 SoC，经 spimemio 直接从 SPI flash 执行代码（XIP），含 UART、固件与 iCE40 板级示例。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Reference design / 参考设计
- **Direction / 方向：** Reference Designs / 参考设计
- **Interfaces / 接口：** Data / files / 数据 / 文件
- **License / 许可证：** ISC
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Reference design / 参考设计](../tags/reference-design.md) · [RISC-V / RISC-V](../tags/risc-v.md) · [RTL / RTL](../tags/rtl.md)

## Links / 相关链接

- **Repository / 仓库：** [PicoSoC directory in the picorv32 repository](https://github.com/YosysHQ/picorv32/tree/main/picosoc)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [YosysHQ/picorv32](https://github.com/YosysHQ/picorv32) | 4,396 | 2026-09-07T08:01:26Z | 2026-12-29T04:32:00Z | Snapshot / 快照; archived / 已归档 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [PicoRV32](../../resources/reference-designs/picorv32.md)
- [Yosys](../../resources/synthesis/yosys.md)
<!-- resource:end -->

## English

PicoSoC lives in the picorv32 repository's picosoc/ directory: a small SoC wrapping PicoRV32 with spimemio (execute-in-place from SPI flash, mapped at 0x00000000/0x01000000 with a small SRAM scratchpad), simpleuart, demo firmware (firmware.c, start.s, linker script) and testbenches. Board implementations for the iCE40-HX8K breakout and iCEBreaker are included, and the README positions it as a turn-key control solution for both ASIC and FPGA designs. For agents it is the natural next step after bare picorv32: a complete SoC-level smoke test with memory map, firmware build and peripherals, still small enough to synthesize quickly. The parent repository is archived, so the design is stable but unmaintained.

## 简体中文

PicoSoC 位于 picorv32 仓库的 picosoc/ 目录：一个包裹 PicoRV32 的小型 SoC，含 spimemio（从 SPI flash 就地执行 XIP，映射到 0x00000000/0x01000000，叠加小容量 SRAM scratchpad）、simpleuart、示例固件（firmware.c、start.s、链接脚本）与 testbench。附带 iCE40-HX8K  breakout 与 iCEBreaker 板级实现，README 将其定位为 ASIC 与 FPGA 均可用的交钥匙控制方案。对 agent 而言，它是裸 picorv32 之后的自然进阶：带内存映射、固件构建与外设的完整 SoC 级冒烟测试，规模仍小到可以快速综合。父仓库已归档，设计稳定但不再维护。
