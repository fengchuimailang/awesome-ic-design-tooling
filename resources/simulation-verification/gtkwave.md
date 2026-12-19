# GTKWave — waveform viewer

<!-- metadata
{
  "id": "gtkwave",
  "title": "GTKWave — waveform viewer",
  "name": "GTKWave",
  "direction": "simulation-verification",
  "tags": [
    "waveform",
    "simulation"
  ],
  "types": [
    "tool"
  ],
  "interfaces": [
    "cli",
    "tcl",
    "gui"
  ],
  "license": "GPL-2.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/gtkwave/gtkwave",
      "kind": "repository"
    },
    {
      "label": "Project site",
      "url": "https://gtkwave.sourceforge.io/",
      "kind": "source"
    }
  ],
  "related": [
    "wellen"
  ],
  "also_in": [],
  "summary": [
    "Waveform viewer for VCD/FST/GHW with Tcl scripting; agent scenarios favor programmatic parsers.",
    "VCD/FST/GHW 波形查看器，支持 Tcl 脚本；agent 场景更多用程序化解析。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具
- **Direction / 方向：** Simulation, Verification and Formal / 仿真、验证与形式化
- **Interfaces / 接口：** CLI / 命令行; Tcl / Tcl; GUI / 图形界面
- **License / 许可证：** GPL-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Waveforms / 波形分析](../tags/waveform.md) · [Simulation / 仿真](../tags/simulation.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/gtkwave/gtkwave)
- **Source / 原始来源：** [Project site](https://gtkwave.sourceforge.io/)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [gtkwave/gtkwave](https://github.com/gtkwave/gtkwave) | 1,062 | 2026-11-12T16:08:48Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [wellen](../../resources/simulation-verification/wellen.md)
<!-- resource:end -->

## English

GTKWave is the standard open-source waveform viewer, scriptable through Tcl for batch signal extraction and save-file generation. For agents, programmatic parsers such as wellen are usually more useful than the GUI; GTKWave remains handy for human inspection of simulation dumps.

## 简体中文

GTKWave 是标准开源波形查看器，可通过 Tcl 脚本做批量信号提取与 save-file 生成。对 agent 而言，wellen 这类程序化解析器通常比 GUI 更有用；GTKWave 仍适合人工检查仿真波形。
