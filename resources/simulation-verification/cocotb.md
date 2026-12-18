# cocotb — Python-based chip verification

<!-- metadata
{
  "id": "cocotb",
  "title": "cocotb — Python-based chip verification",
  "name": "cocotb",
  "direction": "simulation-verification",
  "tags": [
    "simulation",
    "testbench",
    "verification"
  ],
  "types": [
    "framework"
  ],
  "interfaces": [
    "python"
  ],
  "license": "BSD-3-Clause",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/cocotb/cocotb",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://docs.cocotb.org",
      "kind": "docs"
    }
  ],
  "related": [
    "verilator",
    "iverilog"
  ],
  "also_in": [],
  "summary": [
    "Python coroutine testbench framework driving Verilator, Icarus and commercial simulators.",
    "Python 协程 testbench 框架，可驱动 Verilator、Icarus 及商业仿真器。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Flow framework / 流程框架
- **Direction / 方向：** Simulation, Verification and Formal / 仿真、验证与形式化
- **Interfaces / 接口：** Python / Python
- **License / 许可证：** BSD-3-Clause
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Simulation / 仿真](../tags/simulation.md) · [Testbench / 测试平台](../tags/testbench.md) · [Verification / 验证](../tags/verification.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/cocotb/cocotb)
- **Documentation / 文档：** [Documentation](https://docs.cocotb.org)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [cocotb/cocotb](https://github.com/cocotb/cocotb) | 2,623 | 2026-12-18T00:34:51Z | 2026-12-18T14:23:01Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Verilator](../../resources/simulation-verification/verilator.md)
- [Icarus Verilog](../../resources/simulation-verification/iverilog.md)
<!-- resource:end -->

## English

cocotb lets verification be written as Python coroutines instead of HDL testbenches, with drivers, monitors and scoreboards in ordinary Python. It attaches to Verilator, Icarus, and commercial simulators through VPI/VHPI/FLI. This is the most natural entry point for an agent that writes and runs verification code.

## 简体中文

cocotb 用 Python 协程而非 HDL 编写验证，driver、monitor、scoreboard 都是普通 Python。通过 VPI/VHPI/FLI 对接 Verilator、Icarus 与商业仿真器。这是 agent 编写并运行验证代码最自然的入口。
