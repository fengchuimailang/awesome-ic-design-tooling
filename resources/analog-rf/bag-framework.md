# BAG — Berkeley Analog Generator framework

<!-- metadata
{
  "id": "bag-framework",
  "title": "BAG — Berkeley Analog Generator framework",
  "name": "BAG (Berkeley Analog Generator)",
  "direction": "analog-rf",
  "tags": [
    "analog",
    "circuit-generator",
    "layout-automation",
    "schematic"
  ],
  "types": [
    "framework",
    "research"
  ],
  "interfaces": [
    "python"
  ],
  "license": "BSD-3-Clause",
  "access": "open",
  "links": [
    {
      "label": "BAG framework repository",
      "url": "https://github.com/ucb-art/BAG_framework",
      "kind": "repository"
    },
    {
      "label": "sky130 workspace",
      "url": "https://github.com/ucb-art/bag3_skywater130_workspace",
      "kind": "repository"
    }
  ],
  "related": [
    "align"
  ],
  "also_in": [],
  "summary": [
    "Parameterized analog circuit generators (schematic + layout + testbenches); needs a PDK workspace such as sky130.",
    "参数化模拟电路生成器（原理图 + 版图 + testbench）；需配套 PDK workspace（如 sky130）。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Flow framework / 流程框架; Research project / 研究项目
- **Direction / 方向：** Analog and RF / 模拟与射频
- **Interfaces / 接口：** Python / Python
- **License / 许可证：** BSD-3-Clause
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Analog / RF / 模拟 / RF](../tags/analog.md) · [Circuit generator / 电路生成器](../tags/circuit-generator.md) · [Layout automation / 版图自动化](../tags/layout-automation.md) · [Schematic / 原理图](../tags/schematic.md)

## Links / 相关链接

- **Repository / 仓库：** [BAG framework repository](https://github.com/ucb-art/BAG_framework)
- **Repository / 仓库：** [sky130 workspace](https://github.com/ucb-art/bag3_skywater130_workspace)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [ucb-art/BAG_framework](https://github.com/ucb-art/BAG_framework) | 176 | 2022-12-04T01:18:38Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |
| [ucb-art/bag3_skywater130_workspace](https://github.com/ucb-art/bag3_skywater130_workspace) | 7 | 2024-05-27T16:58:51Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [ALIGN](../../resources/analog-rf/align.md)
<!-- resource:end -->

## English

BAG lets designers write Python generators that produce schematic, layout and testbenches for parameterized analog circuits, with characterization loops built in. It is the framework closest in spirit to agent-driven analog design, but has a steep setup curve: a process-specific workspace (e.g. bag3_skywater130_workspace) and tool integration are required.

## 简体中文

BAG 让设计者用 Python 编写生成器，为参数化模拟电路产出原理图、版图与 testbench，内置 characterization 回路。它是与 agent 驱动模拟设计思路最契合的框架，但搭建门槛高：需要工艺专属 workspace（如 bag3_skywater130_workspace）与工具集成。
