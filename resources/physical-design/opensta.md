# OpenSTA — gate-level static timing analyzer

<!-- metadata
{
  "id": "opensta",
  "title": "OpenSTA — gate-level static timing analyzer",
  "name": "OpenSTA",
  "direction": "physical-design",
  "tags": [
    "sta",
    "physical-design"
  ],
  "types": [
    "tool",
    "library"
  ],
  "interfaces": [
    "tcl",
    "cpp"
  ],
  "license": "GPL-3.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/parallaxsw/OpenSTA",
      "kind": "repository"
    }
  ],
  "related": [
    "openroad"
  ],
  "also_in": [],
  "summary": [
    "Gate-level static timing analysis reading Liberty/SDC/Verilog netlists/SPEF; OpenROAD's timing engine.",
    "门级静态时序分析器，读 Liberty/SDC/Verilog 网表/SPEF；OpenROAD 的时序引擎。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具; Library / 库
- **Direction / 方向：** Physical Design and Timing / 物理设计与时序
- **Interfaces / 接口：** Tcl / Tcl; C++ / C++
- **License / 许可证：** GPL-3.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Static timing analysis / 静态时序分析](../tags/sta.md) · [Physical design / 物理设计](../tags/physical-design.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/parallaxsw/OpenSTA)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [parallaxsw/OpenSTA](https://github.com/parallaxsw/OpenSTA) | 138 | 2026-12-17T18:56:36Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [OpenROAD](../../resources/physical-design/openroad.md)
<!-- resource:end -->

## English

OpenSTA performs setup/hold analysis, reports timing paths and accepts SDC constraints through a Tcl interface; it is embedded in OpenROAD and also usable standalone. Agents can parse its path reports to locate critical paths; the canonical repository is parallaxsw/OpenSTA (The-OpenROAD-Project keeps a fork).

## 简体中文

OpenSTA 做 setup/hold 分析、报告时序路径，经 Tcl 接口接受 SDC 约束；内嵌于 OpenROAD，也可独立使用。agent 可解析其路径报告定位关键路径。主仓库为 parallaxsw/OpenSTA（The-OpenROAD-Project 下为 fork）。
