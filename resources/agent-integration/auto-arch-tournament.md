# auto-arch-tournament — autonomous microarchitecture research loop

<!-- metadata
{
  "id": "auto-arch-tournament",
  "title": "auto-arch-tournament — autonomous microarchitecture research loop",
  "name": "auto-arch-tournament",
  "direction": "agent-integration",
  "tags": [
    "agent-integration",
    "rtl",
    "risc-v"
  ],
  "types": [
    "research"
  ],
  "interfaces": [
    "cli",
    "data"
  ],
  "license": "Apache-2.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/FeSens/auto-arch-tournament",
      "kind": "repository"
    },
    {
      "label": "HWE Bench leaderboard and methodology",
      "url": "https://hwebench.com",
      "kind": "source"
    }
  ],
  "related": [
    "opentpu",
    "vexriscv",
    "verilator"
  ],
  "also_in": [],
  "summary": [
    "Agent loop that evolves an RV32IM CPU: hypothesis in an isolated worktree, gated by riscv-formal + Verilator cosim + 3-seed FPGA PnR, merged only on CoreMark/MHz gains.",
    "进化 RV32IM CPU 的 agent 闭环：隔离 worktree 中实现微架构假设，经 riscv-formal + Verilator 协同仿真 + 3 种子 FPGA PnR 把关，仅 CoreMark/MHz 提升才合并。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Research project / 研究项目
- **Direction / 方向：** Agent Integrations and Evaluation / Agent 集成与评测
- **Interfaces / 接口：** CLI / 命令行; Data / files / 数据 / 文件
- **License / 许可证：** Apache-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Agent integration / Agent 集成](../tags/agent-integration.md) · [RTL / RTL](../tags/rtl.md) · [RISC-V / RISC-V](../tags/risc-v.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/FeSens/auto-arch-tournament)
- **Source / 原始来源：** [HWE Bench leaderboard and methodology](https://hwebench.com)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [FeSens/auto-arch-tournament](https://github.com/FeSens/auto-arch-tournament) | 216 | 2026-11-27T17:39:50Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [openTPU](../../resources/reference-designs/opentpu.md)
- [VexRiscv](../../resources/reference-designs/vexriscv.md)
- [Verilator](../../resources/simulation-verification/verilator.md)
<!-- resource:end -->

## English

auto-arch-tournament points an autonomous agent research loop at a SystemVerilog RV32IM CPU: each round the agent proposes a microarchitectural hypothesis, implements it in an isolated git worktree on a dedicated branch, and passes it through riscv-formal, Verilator cosimulation and 3-seed FPGA place-and-route; only hypotheses beating the current champion on CoreMark/MHz are merged. Multiple cores can iterate in parallel via `make loop TARGET=<name>`. The maintainers report 73 hypotheses in ~10 hours taking a locked baseline from 2.23 to 2.91 CoreMark/MHz (+92% fitness, above VexRiscv's published 2.30 with 40% fewer LUTs); these are reported results, and the HWE Bench leaderboard notes single-repetition runs are a record, not a tested ranking. For agent builders it is a concrete closed-loop template: formal + simulation + physical-design gates, worktree isolation, and a measurable fitness function. It is the predecessor of openTPU.

## 简体中文

auto-arch-tournament 把自主 agent 研究闭环对准一个 SystemVerilog RV32IM CPU：每轮 agent 提出微架构假设，在专属分支的隔离 git worktree 中实现，依次通过 riscv-formal、Verilator 协同仿真与 3 种子 FPGA 布局布线；只有 CoreMark/MHz 超过当前冠军的假设才被合并。`make loop TARGET=<name>` 支持多核并行迭代。维护者报告约 10 小时 73 个假设，把锁定基线从 2.23 提升到 2.91 CoreMark/MHz（fitness +92%，超过 VexRiscv 公布的 2.30 且 LUT 少 40%）；这些是自报结果，HWE Bench 榜单也注明单次重复的运行只是记录而非经检验的排名。对 agent 构建者，它是具体的闭环模板：形式验证 + 仿真 + 物理设计三重把关、worktree 隔离、可度量的 fitness 函数。它是 openTPU 的前身。
