# netgen — LVS tool

<!-- metadata
{
  "id": "netgen",
  "title": "netgen — LVS tool",
  "name": "netgen",
  "direction": "physical-verification",
  "tags": [
    "lvs",
    "verification"
  ],
  "types": [
    "tool"
  ],
  "interfaces": [
    "tcl",
    "cli"
  ],
  "license": "MIT-style (UC Berkeley)",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/RTimothyEdwards/netgen",
      "kind": "repository"
    }
  ],
  "related": [
    "magic"
  ],
  "also_in": [],
  "summary": [
    "LVS tool comparing SPICE or Verilog netlists; pairs with Magic extraction in open flows.",
    "LVS 工具，对比 SPICE/Verilog 网表；开源流程中与 Magic 提取配套。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具
- **Direction / 方向：** Physical Verification and Layout / 物理验证与版图
- **Interfaces / 接口：** Tcl / Tcl; CLI / 命令行
- **License / 许可证：** MIT-style (UC Berkeley)
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [LVS / LVS](../tags/lvs.md) · [Verification / 验证](../tags/verification.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/RTimothyEdwards/netgen)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [RTimothyEdwards/netgen](https://github.com/RTimothyEdwards/netgen) | 151 | 2026-12-17T08:00:06Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Magic](../../resources/physical-verification/magic.md)
<!-- resource:end -->

## English

netgen compares layout-extracted netlists against schematic or RTL netlists, with Tcl-scriptable setup and batch operation. Together with Magic it completes the open-source LVS path for sky130/GF180 designs.

## 简体中文

netgen 将版图提取网表与原理图或 RTL 网表对比，Tcl 可脚本化配置并支持批处理。与 Magic 配合构成 sky130/GF180 设计的开源 LVS 路径。
