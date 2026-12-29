# netlistsvg — SVG schematics from Yosys JSON netlists

<!-- metadata
{
  "id": "netlistsvg",
  "title": "netlistsvg — SVG schematics from Yosys JSON netlists",
  "name": "netlistsvg",
  "direction": "rtl-parsing",
  "tags": [
    "rtl",
    "visualization"
  ],
  "types": [
    "tool"
  ],
  "interfaces": [
    "cli"
  ],
  "license": "MIT",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/nturley/netlistsvg",
      "kind": "repository"
    },
    {
      "label": "Online demo",
      "url": "https://nturley.github.io/netlistsvg",
      "kind": "source"
    }
  ],
  "related": [
    "yosys"
  ],
  "also_in": [],
  "summary": [
    "Draws SVG schematics from Yosys write_json netlists using elkjs layout; useful for visual netlist inspection.",
    "用 elkjs 布局把 Yosys write_json 网表画成 SVG 原理图，适合网表可视化检查。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具
- **Direction / 方向：** RTL Understanding and Parsing / RTL 理解与解析
- **Interfaces / 接口：** CLI / 命令行
- **License / 许可证：** MIT
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [RTL / RTL](../tags/rtl.md) · [Visualization / 可视化](../tags/visualization.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/nturley/netlistsvg)
- **Source / 原始来源：** [Online demo](https://nturley.github.io/netlistsvg)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [nturley/netlistsvg](https://github.com/nturley/netlistsvg) | 850 | 2024-01-25T15:56:06Z | 2026-12-29T04:32:00Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Yosys](../../resources/synthesis/yosys.md)
<!-- resource:end -->

## English

netlistsvg renders a Yosys JSON netlist (from the `write_json` command) into an SVG schematic, with automatic layout via elkjs and a skin file controlling cell shapes. For agent builders it closes a perception gap: after synthesis or transformation, the netlist can be turned into a diagram for multimodal inspection, and the SVG remains structured XML that can also be parsed programmatically. Node.js CLI (npm install -g netlistsvg) with a JavaScript library underneath. Maintenance is quiet: the last repository push in the collected snapshot is January 2024, so treat it as stable-but-unmaintained rather than actively developed.

## 简体中文

netlistsvg 把 Yosys JSON 网表（`write_json` 命令输出）渲染为 SVG 原理图，用 elkjs 自动布局，skin 文件控制单元形状。对 agent 构建者它补上了一个感知缺口：综合或变换之后，网表可以变成图供多模态检查，而 SVG 本身仍是结构化 XML，也可程序化解析。Node.js CLI（npm install -g netlistsvg），底层是 JavaScript 库。维护安静：采集快照中最近推送为 2024 年 1 月，应视为稳定但停止维护，而非活跃开发。
