# Ibex — 32-bit RISC-V CPU core

<!-- metadata
{
  "id": "ibex",
  "title": "Ibex — 32-bit RISC-V CPU core",
  "name": "Ibex",
  "direction": "reference-designs",
  "tags": [
    "reference-design",
    "risc-v",
    "rtl",
    "verification"
  ],
  "types": [
    "design"
  ],
  "interfaces": [
    "data"
  ],
  "license": "Apache-2.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/lowRISC/ibex",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://ibex-core.readthedocs.io",
      "kind": "docs"
    }
  ],
  "related": [
    "picorv32",
    "opentitan",
    "openroad-flow-scripts"
  ],
  "also_in": [],
  "summary": [
    "32-bit RISC-V core with a complete verification environment; an ORFS example design.",
    "32 位 RISC-V 核，验证环境完整；ORFS 示例设计。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Reference design / 参考设计
- **Direction / 方向：** Reference Designs / 参考设计
- **Interfaces / 接口：** Data / files / 数据 / 文件
- **License / 许可证：** Apache-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Reference design / 参考设计](../tags/reference-design.md) · [RISC-V / RISC-V](../tags/risc-v.md) · [RTL / RTL](../tags/rtl.md) · [Verification / 验证](../tags/verification.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/lowRISC/ibex)
- **Documentation / 文档：** [Documentation](https://ibex-core.readthedocs.io)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [lowRISC/ibex](https://github.com/lowRISC/ibex) | 2,233 | 2026-12-18T18:06:40Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [PicoRV32](../../resources/reference-designs/picorv32.md)
- [OpenTitan](../../resources/reference-designs/opentitan.md)
- [OpenROAD-flow-scripts (ORFS)](../../resources/physical-design/openroad-flow-scripts.md)
<!-- resource:end -->

## English

Ibex is a production-quality 32-bit RISC-V core (RV32IMC/IMCB) from lowRISC with a rich verification environment including riscv-dv based test generation and cocotb-style testbenches. ORFS ships it as an example, giving agents a mid-size design with realistic constraints and metrics.

## 简体中文

Ibex 是 lowRISC 的产品级 32 位 RISC-V 核（RV32IMC/IMCB），验证环境丰富，含基于 riscv-dv 的测试生成与 cocotb 风格 testbench。ORFS 将其作为示例，为 agent 提供带真实约束与指标的中等规模设计。
