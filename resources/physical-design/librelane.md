# LibreLane — ASIC implementation flow infrastructure

<!-- metadata
{
  "id": "librelane",
  "title": "LibreLane — ASIC implementation flow infrastructure",
  "name": "LibreLane",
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
    "python",
    "cli"
  ],
  "license": "Apache-2.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/librelane/librelane",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://librelane.readthedocs.io",
      "kind": "docs"
    }
  ],
  "related": [
    "openroad-flow-scripts"
  ],
  "also_in": [],
  "summary": [
    "Python ASIC implementation flow infrastructure, successor to OpenLane; config-driven, composable steps.",
    "Python 实现的 ASIC 实现流程基础设施，OpenLane 继任者；配置驱动、步骤可组合。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Flow framework / 流程框架
- **Direction / 方向：** Physical Design and Timing / 物理设计与时序
- **Interfaces / 接口：** Python / Python; CLI / 命令行
- **License / 许可证：** Apache-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Physical design / 物理设计](../tags/physical-design.md) · [Synthesis / 综合](../tags/synthesis.md) · [Static timing analysis / 静态时序分析](../tags/sta.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/librelane/librelane)
- **Documentation / 文档：** [Documentation](https://librelane.readthedocs.io)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [librelane/librelane](https://github.com/librelane/librelane) | 682 | 2026-12-18T12:38:36Z | 2026-12-18T13:15:52Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [OpenROAD-flow-scripts (ORFS)](../../resources/physical-design/openroad-flow-scripts.md)
<!-- resource:end -->

## English

LibreLane continues the OpenLane lineage (maintained by the original team) as a Python-native flow: steps are classical Python objects, configuration is YAML/JSON, and flows can be composed or subclassed. Its Python-first design is convenient for agents that generate or modify flow logic programmatically.

## 简体中文

LibreLane 由原 OpenLane 团队维护，延续其路线并以 Python 原生实现：步骤是普通 Python 对象，配置为 YAML/JSON，流程可组合或继承。Python 优先的设计便于 agent 程序化生成或修改流程逻辑。
