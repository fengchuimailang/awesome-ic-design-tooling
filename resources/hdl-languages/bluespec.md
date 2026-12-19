# Bluespec Compiler (BSC) — BSV to Verilog

<!-- metadata
{
  "id": "bluespec",
  "title": "Bluespec Compiler (BSC) — BSV to Verilog",
  "name": "Bluespec (bsc)",
  "direction": "hdl-languages",
  "tags": [
    "hdl-generator",
    "rtl"
  ],
  "types": [
    "language",
    "tool"
  ],
  "interfaces": [
    "cli"
  ],
  "license": "BSD-3-Clause",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/B-Lang-org/bsc",
      "kind": "repository"
    }
  ],
  "related": [
    "chisel",
    "clash"
  ],
  "also_in": [],
  "summary": [
    "Compiler for BSV: rule-based concurrency with guarded atomic actions, emitting Verilog.",
    "BSV 编译器：基于规则的并发语义（守卫原子动作），输出 Verilog。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** HDL language / HDL 语言; Tool / 工具
- **Direction / 方向：** HDL Languages and Generators / HDL 语言与生成器
- **Interfaces / 接口：** CLI / 命令行
- **License / 许可证：** BSD-3-Clause
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [HDL generator / HDL 生成器](../tags/hdl-generator.md) · [RTL / RTL](../tags/rtl.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/B-Lang-org/bsc)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [B-Lang-org/bsc](https://github.com/B-Lang-org/bsc) | 1,159 | 2026-12-16T21:27:34Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Chisel](../../resources/hdl-languages/chisel.md)
- [Clash](../../resources/hdl-languages/clash.md)
<!-- resource:end -->

## English

Bluespec SystemVerilog (BSV) raises abstraction with rules and guarded atomic actions, letting the compiler schedule concurrent hardware automatically. The open-source BSC compiler (formerly Bluespec Inc.) targets Verilog simulation and synthesis. Used in academia and some commercial projects; the semantic model differs substantially from RTL, which changes how an agent must reason about designs.

## 简体中文

Bluespec SystemVerilog（BSV）用规则与守卫原子动作提高抽象层次，由编译器自动调度并发硬件。开源 BSC 编译器（原 Bluespec 公司）输出 Verilog 供仿真与综合。用于学术与部分商业项目；语义模型与 RTL 差异大，agent 推理设计的方式也需相应改变。
