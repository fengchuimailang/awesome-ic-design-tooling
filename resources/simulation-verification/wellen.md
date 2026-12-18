# wellen — waveform datastructures in Rust

<!-- metadata
{
  "id": "wellen",
  "title": "wellen — waveform datastructures in Rust",
  "name": "wellen",
  "direction": "simulation-verification",
  "tags": [
    "waveform",
    "simulation"
  ],
  "types": [
    "library"
  ],
  "interfaces": [
    "rust",
    "python"
  ],
  "license": "BSD-3-Clause",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/ekiwi/wellen",
      "kind": "repository"
    }
  ],
  "related": [
    "gtkwave"
  ],
  "also_in": [],
  "summary": [
    "Rust waveform parsing library (VCD/FST/GHW) with Python bindings for programmatic analysis.",
    "Rust 波形解析库（VCD/FST/GHW），带 Python 绑定，适合程序化分析。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Library / 库
- **Direction / 方向：** Simulation, Verification and Formal / 仿真、验证与形式化
- **Interfaces / 接口：** Rust / Rust; Python / Python
- **License / 许可证：** BSD-3-Clause
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Waveforms / 波形分析](../tags/waveform.md) · [Simulation / 仿真](../tags/simulation.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/ekiwi/wellen)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [ekiwi/wellen](https://github.com/ekiwi/wellen) | 152 | 2026-11-30T18:09:09Z | 2026-12-18T14:23:01Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [GTKWave](../../resources/simulation-verification/gtkwave.md)
<!-- resource:end -->

## English

wellen loads VCD, FST and GHW waveforms into efficient data structures with a Python API, letting agents query signal values, transitions and hierarchies directly instead of eyeballing a viewer. It pairs naturally with cocotb/Verilator simulation output for automated debugging.

## 简体中文

wellen 将 VCD/FST/GHW 波形加载为高效数据结构并提供 Python API，agent 可直接查询信号值、跳变与层次，而不必盯着查看器。与 cocotb/Verilator 的仿真输出天然配套，适合自动化调试。
