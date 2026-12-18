# OpenROAD-flow-scripts — RTL-to-GDS flow platform

<!-- metadata
{
  "id": "openroad-flow-scripts",
  "title": "OpenROAD-flow-scripts — RTL-to-GDS flow platform",
  "name": "OpenROAD-flow-scripts (ORFS)",
  "direction": "physical-design",
  "tags": [
    "physical-design",
    "synthesis",
    "sta"
  ],
  "types": [
    "framework"
  ],
  "interfaces": [
    "cli",
    "tcl",
    "python"
  ],
  "license": "BSD-3-Clause",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://openroad-flow-scripts.readthedocs.io",
      "kind": "docs"
    }
  ],
  "related": [
    "openroad",
    "yosys",
    "librelane"
  ],
  "also_in": [],
  "summary": [
    "Complete RTL-to-GDS flow on OpenROAD + Yosys with PDK configs and runnable example designs.",
    "基于 OpenROAD + Yosys 的完整 RTL-to-GDS 流程，带多 PDK 配置与可运行示例设计。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Flow framework / 流程框架
- **Direction / 方向：** Physical Design and Timing / 物理设计与时序
- **Interfaces / 接口：** CLI / 命令行; Tcl / Tcl; Python / Python
- **License / 许可证：** BSD-3-Clause
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Physical design / 物理设计](../tags/physical-design.md) · [Synthesis / 综合](../tags/synthesis.md) · [Static timing analysis / 静态时序分析](../tags/sta.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts)
- **Documentation / 文档：** [Documentation](https://openroad-flow-scripts.readthedocs.io)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [The-OpenROAD-Project/OpenROAD-flow-scripts](https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts) | 858 | 2026-12-18T14:15:48Z | 2026-12-18T14:23:01Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [OpenROAD](../../resources/physical-design/openroad.md)
- [Yosys](../../resources/synthesis/yosys.md)
- [LibreLane](../../resources/physical-design/librelane.md)
<!-- resource:end -->

## English

ORFS wraps Yosys and OpenROAD into a Make-driven flow with per-PDK configurations (sky130hd, nangate45, asap7, ...) and example designs such as gcd and Ibex. It adds timing repair, structured metrics JSON and regression infrastructure, making it the preferred scaffold for end-to-end agent experiments.

## 简体中文

ORFS 将 Yosys 与 OpenROAD 封装为 Make 驱动的流程，提供各 PDK 配置（sky130hd、nangate45、asap7 等）和 gcd、Ibex 等示例设计。它补充了时序修复、结构化 metrics JSON 与回归基础设施，是 agent 端到端实验的首选脚手架。
