# OpenROAD — unified RTL-to-GDS application

<!-- metadata
{
  "id": "openroad",
  "title": "OpenROAD — unified RTL-to-GDS application",
  "name": "OpenROAD",
  "direction": "physical-design",
  "tags": [
    "physical-design",
    "sta"
  ],
  "types": [
    "tool",
    "framework"
  ],
  "interfaces": [
    "tcl",
    "python",
    "cpp"
  ],
  "license": "BSD-3-Clause",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/The-OpenROAD-Project/OpenROAD",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://openroad.readthedocs.io",
      "kind": "docs"
    }
  ],
  "related": [
    "openroad-flow-scripts",
    "opensta",
    "yosys"
  ],
  "also_in": [],
  "summary": [
    "RTL-to-GDS application: floorplan, place, CTS, route, extraction and timing; OpenDB is scriptable.",
    "RTL-to-GDS 统一应用：floorplan、放置、CTS、布线、寄生提取与时序；OpenDB 数据库可程序化读写。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具; Flow framework / 流程框架
- **Direction / 方向：** Physical Design and Timing / 物理设计与时序
- **Interfaces / 接口：** Tcl / Tcl; Python / Python; C++ / C++
- **License / 许可证：** BSD-3-Clause
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Physical design / 物理设计](../tags/physical-design.md) · [Static timing analysis / 静态时序分析](../tags/sta.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/The-OpenROAD-Project/OpenROAD)
- **Documentation / 文档：** [Documentation](https://openroad.readthedocs.io)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [The-OpenROAD-Project/OpenROAD](https://github.com/The-OpenROAD-Project/OpenROAD) | 3,409 | 2026-12-19T00:18:11Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [OpenROAD-flow-scripts (ORFS)](../../resources/physical-design/openroad-flow-scripts.md)
- [OpenSTA](../../resources/physical-design/opensta.md)
- [Yosys](../../resources/synthesis/yosys.md)
<!-- resource:end -->

## English

OpenROAD integrates the full physical implementation flow in one application with Tcl and Python command interfaces. Its OpenDB database can be read and modified programmatically, letting agents inspect and edit placement, routing and timing data directly. A locally verified minimal flow (gcd on Nangate45) is recorded in notes/openroad-gcd-nangate45.md.

## 简体中文

OpenROAD 在单一应用内集成完整物理实现流程，提供 Tcl 与 Python 命令接口。其 OpenDB 数据库可程序化读写，agent 能直接检查和修改放置、布线与时序数据。本机已验证的最小流程（gcd @ Nangate45）记录在 notes/openroad-gcd-nangate45.md。
