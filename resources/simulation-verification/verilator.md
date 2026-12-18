# Verilator — open-source SystemVerilog simulator and lint

<!-- metadata
{
  "id": "verilator",
  "title": "Verilator — open-source SystemVerilog simulator and lint",
  "name": "Verilator",
  "direction": "simulation-verification",
  "tags": [
    "simulation",
    "rtl",
    "lint"
  ],
  "types": [
    "tool"
  ],
  "interfaces": [
    "cli",
    "cpp"
  ],
  "license": "LGPL-3.0 / Artistic-2.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/verilator/verilator",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://verilator.org",
      "kind": "docs"
    }
  ],
  "related": [
    "iverilog",
    "cocotb"
  ],
  "also_in": [],
  "summary": [
    "Fastest open-source SV simulator; compiles RTL to cycle-accurate C++/SystemC models, also does lint.",
    "最快的开源 SV 仿真器，把 RTL 编译为周期精确的 C++/SystemC 模型，也做 lint。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具
- **Direction / 方向：** Simulation, Verification and Formal / 仿真、验证与形式化
- **Interfaces / 接口：** CLI / 命令行; C++ / C++
- **License / 许可证：** LGPL-3.0 / Artistic-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Simulation / 仿真](../tags/simulation.md) · [RTL / RTL](../tags/rtl.md) · [Lint / formatting / Lint / 格式化](../tags/lint.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/verilator/verilator)
- **Documentation / 文档：** [Documentation](https://verilator.org)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [verilator/verilator](https://github.com/verilator/verilator) | 4,183 | 2026-12-18T01:43:54Z | 2026-12-18T13:15:52Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Icarus Verilog](../../resources/simulation-verification/iverilog.md)
- [cocotb](../../resources/simulation-verification/cocotb.md)
<!-- resource:end -->

## English

Verilator compiles synthesizable SystemVerilog into fast cycle-accurate C++ or SystemC models; the agent writes or generates a C++ harness to drive clocks, stimuli and checks. It is the standard engine behind cocotb-based open flows and also offers strong lint. It does not support delays or full behavioral timing simulation.

## 简体中文

Verilator 把可综合 SystemVerilog 编译为高速周期精确 C++/SystemC 模型；agent 编写或生成 C++ harness 驱动时钟、激励与检查。它是 cocotb 开源流程的标准引擎，lint 能力也很强。不支持延迟和完整行为级时序仿真。
