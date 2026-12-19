# Magic — VLSI layout tool

<!-- metadata
{
  "id": "magic",
  "title": "Magic — VLSI layout tool",
  "name": "Magic",
  "direction": "physical-verification",
  "tags": [
    "layout",
    "drc",
    "extraction"
  ],
  "types": [
    "tool"
  ],
  "interfaces": [
    "tcl",
    "gui"
  ],
  "license": "MIT-style (UC Berkeley)",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/RTimothyEdwards/magic",
      "kind": "repository"
    }
  ],
  "related": [
    "netgen",
    "klayout"
  ],
  "also_in": [],
  "summary": [
    "Layout editor with DRC and parasitic extraction; standard in sky130/GF180 open flows, fully Tcl-scriptable.",
    "版图编辑 + DRC + 寄生提取工具；sky130/GF180 开源流程标准配置，Tcl 完全可脚本化。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具
- **Direction / 方向：** Physical Verification and Layout / 物理验证与版图
- **Interfaces / 接口：** Tcl / Tcl; GUI / 图形界面
- **License / 许可证：** MIT-style (UC Berkeley)
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Layout / 版图](../tags/layout.md) · [DRC / DRC](../tags/drc.md) · [Parasitic extraction / 寄生提取](../tags/extraction.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/RTimothyEdwards/magic)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [RTimothyEdwards/magic](https://github.com/RTimothyEdwards/magic) | 742 | 2026-12-12T08:00:03Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [netgen](../../resources/physical-verification/netgen.md)
- [KLayout](../../resources/physical-verification/klayout.md)
<!-- resource:end -->

## English

Magic edits layout, runs interactive and batch DRC, and extracts parasitics for post-layout simulation. Everything is reachable through Tcl, including headless batch runs, which suits agent-driven physical verification. It is the reference DRC/extraction tool of the open-pdks sky130 and GF180 flows.

## 简体中文

Magic 编辑版图、执行交互与批量 DRC，并提取寄生参数用于后仿。所有功能均可经 Tcl 调用（含无头批处理），适合 agent 驱动的物理验证。它是 open-pdks sky130/GF180 流程的参考 DRC/提取工具。
