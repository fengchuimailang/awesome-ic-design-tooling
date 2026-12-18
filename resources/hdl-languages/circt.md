# CIRCT — circuit IR compilers and tools

<!-- metadata
{
  "id": "circt",
  "title": "CIRCT — circuit IR compilers and tools",
  "name": "CIRCT",
  "direction": "hdl-languages",
  "tags": [
    "hardware-compiler",
    "rtl"
  ],
  "types": [
    "tool",
    "framework"
  ],
  "interfaces": [
    "cli",
    "cpp",
    "python"
  ],
  "license": "Apache-2.0 with LLVM exception",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/llvm/circt",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://circt.llvm.org",
      "kind": "docs"
    }
  ],
  "related": [
    "chisel",
    "yosys"
  ],
  "also_in": [],
  "summary": [
    "LLVM-incubator MLIR-based hardware compiler: FIRRTL/HW dialects, Chisel-to-Verilog and HLS flows.",
    "LLVM 孵化的 MLIR 硬件编译器：FIRRTL/HW 方言，Chisel 到 Verilog 及 HLS 流程。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具; Flow framework / 流程框架
- **Direction / 方向：** HDL Languages and Generators / HDL 语言与生成器
- **Interfaces / 接口：** CLI / 命令行; C++ / C++; Python / Python
- **License / 许可证：** Apache-2.0 with LLVM exception
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Hardware compiler / 硬件编译器](../tags/hardware-compiler.md) · [RTL / RTL](../tags/rtl.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/llvm/circt)
- **Documentation / 文档：** [Documentation](https://circt.llvm.org)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [llvm/circt](https://github.com/llvm/circt) | 2,296 | 2026-12-18T04:39:58Z | 2026-12-18T14:23:01Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Chisel](../../resources/hdl-languages/chisel.md)
- [Yosys](../../resources/synthesis/yosys.md)
<!-- resource:end -->

## English

CIRCT applies MLIR compiler infrastructure to hardware: dialects for FIRRTL, HW, Comb and Seq lower Chisel/FIRRTL designs to Verilog, with growing HLS and verification support. It is the modern successor path for FIRRTL (the standalone repo is archived) and a promising substrate for agents that transform RTL programmatically through compiler passes.

## 简体中文

CIRCT 将 MLIR 编译器基础设施应用于硬件：FIRRTL、HW、Comb、Seq 等方言把 Chisel/FIRRTL 设计降为 Verilog，HLS 与验证支持持续扩展。它是 FIRRTL 的现代继任路径（独立仓库已归档），也是 agent 通过编译 pass 程序化变换 RTL 的有前景底座。
