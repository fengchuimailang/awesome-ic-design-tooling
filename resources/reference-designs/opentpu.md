# openTPU — an open-source AI accelerator, developed by AI

<!-- metadata
{
  "id": "opentpu",
  "title": "openTPU — an open-source AI accelerator, developed by AI",
  "name": "openTPU",
  "direction": "reference-designs",
  "tags": [
    "reference-design",
    "rtl",
    "agent-integration"
  ],
  "types": [
    "design"
  ],
  "interfaces": [
    "data",
    "python",
    "cli"
  ],
  "license": "Apache-2.0",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/FeSens/openTPU",
      "kind": "repository"
    }
  ],
  "related": [
    "xiangshan"
  ],
  "also_in": [
    "agent-integration"
  ],
  "summary": [
    "AI-agent-developed accelerator monorepo: SystemVerilog RTL, ISA, bit-exact simulator, kernel compiler and host stack, running LLMs on a Kintex-7 FPGA card.",
    "AI agent 开发的加速器单仓库：SystemVerilog RTL、ISA、位精确仿真器、内核编译器与主机软件栈，在 Kintex-7 FPGA 卡上运行 LLM。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Reference design / 参考设计
- **Direction / 方向：** Reference Designs / 参考设计
- **Interfaces / 接口：** Data / files / 数据 / 文件; Python / Python; CLI / 命令行
- **License / 许可证：** Apache-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Reference design / 参考设计](../tags/reference-design.md) · [RTL / RTL](../tags/rtl.md) · [Agent integration / Agent 集成](../tags/agent-integration.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/FeSens/openTPU)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [FeSens/openTPU](https://github.com/FeSens/openTPU) | 1,094 | 2026-11-11T21:37:03Z | 2026-12-19T00:33:44Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [XiangShan (香山)](../../resources/reference-designs/xiangshan.md)
<!-- resource:end -->

## English

openTPU is an open-source AI accelerator developed by AI agents, growing out of the auto-arch-tournament experiments. The whole stack lives in one readable monorepo: SystemVerilog RTL (systolic matrix unit, stream engine, LiteDRAM-based memory), an instruction set, a bit-exact simulator, a kernel language with its compiler, a profiler, and host software driving a real PCIe card. The maintainers report running ten modern LLMs (Qwen3, LFM2.5, Gemma 4, SmolLM3, Phi-4-mini, ...) with real weights on an Inspur Kintex-7 xc7k480t card, with device tokens matching the simulator bit for bit; throughput figures are maintainer-measured (tools/qual/perf.py) and should be read as reported results, not independent evaluation. For agent builders it is both a landmark end-to-end case of agent-driven hardware design and a complete, small-enough-to-read accelerator reference from Python matmul down to wires. FPGA-based, not an ASIC flow.

## 简体中文

openTPU 是由 AI agent 开发的开源 AI 加速器，源自 auto-arch-tournament 实验。完整技术栈在一个可读的单仓库中：SystemVerilog RTL（脉动矩阵单元、流引擎、基于 LiteDRAM 的存储）、指令集、位精确仿真器、内核语言及其编译器、profiler，以及驱动真实 PCIe 卡的主机软件。维护者报告在浪潮 Kintex-7 xc7k480t 卡上以真实权重运行十个现代 LLM（Qwen3、LFM2.5、Gemma 4、SmolLM3、Phi-4-mini 等），设备输出与仿真器逐位一致；吞吐数据为维护者自测（tools/qual/perf.py），应视为自报结果而非独立评测。对 agent 构建者而言，它既是 agent 驱动硬件设计的端到端标志性案例，也是从 Python matmul 到连线、规模小到可以通读的完整加速器参考。基于 FPGA，非 ASIC 流程。
