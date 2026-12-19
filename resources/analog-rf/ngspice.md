# ngspice — open-source SPICE simulator

<!-- metadata
{
  "id": "ngspice",
  "title": "ngspice — open-source SPICE simulator",
  "name": "ngspice",
  "direction": "analog-rf",
  "tags": [
    "analog",
    "spice",
    "simulation"
  ],
  "types": [
    "tool"
  ],
  "interfaces": [
    "cli",
    "shared-library",
    "tcl"
  ],
  "license": "BSD-style mix (see COPYING)",
  "access": "open",
  "links": [
    {
      "label": "Project site",
      "url": "https://ngspice.sourceforge.io/",
      "kind": "source"
    },
    {
      "label": "GitHub mirror",
      "url": "https://github.com/imr/ngspice",
      "kind": "repository"
    }
  ],
  "related": [
    "pyspice",
    "xyce",
    "xschem"
  ],
  "also_in": [],
  "summary": [
    "General-purpose SPICE simulator; a shared-library build enables interactive Python/C control for sweeps and closed-loop sizing.",
    "通用 SPICE 仿真器；共享库构建支持 Python/C 交互控制，可做扫参与闭环 sizing。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具
- **Direction / 方向：** Analog and RF / 模拟与射频
- **Interfaces / 接口：** CLI / 命令行; Shared library / 共享库; Tcl / Tcl
- **License / 许可证：** BSD-style mix (see COPYING)
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Analog / RF / 模拟 / RF](../tags/analog.md) · [SPICE simulation / SPICE 仿真](../tags/spice.md) · [Simulation / 仿真](../tags/simulation.md)

## Links / 相关链接

- **Source / 原始来源：** [Project site](https://ngspice.sourceforge.io/)
- **Repository / 仓库：** [GitHub mirror](https://github.com/imr/ngspice)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [imr/ngspice](https://github.com/imr/ngspice) | 245 | 2026-12-18T02:30:06Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [PySpice](../../resources/analog-rf/pyspice.md)
- [Xyce](../../resources/analog-rf/xyce.md)
- [Xschem](../../resources/analog-rf/xschem.md)
<!-- resource:end -->

## English

ngspice is the standard open-source SPICE simulator, supporting transient/AC/DC/noise analyses and .measure/.print batch output. Built as a shared library it can be driven interactively from C or Python (ctypes, PySpice), which is the foundation for agent-driven parameter sweeps and closed-loop analog sizing. Licensing is a mixture of BSD-style statements; see COPYING in the source.

## 简体中文

ngspice 是标准开源 SPICE 仿真器，支持瞬态/AC/DC/噪声分析，.measure/.print 输出可批处理解析。编译为共享库后可从 C 或 Python（ctypes、PySpice）交互驱动，是 agent 扫参与闭环模拟 sizing 的基础。许可证为 BSD 风格混合声明，见源码 COPYING。
