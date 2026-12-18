# Yosys Open SYnthesis Suite

<!-- metadata
{
  "id": "yosys",
  "title": "Yosys Open SYnthesis Suite",
  "name": "Yosys",
  "direction": "synthesis",
  "tags": [
    "synthesis",
    "rtl",
    "formal"
  ],
  "types": [
    "tool",
    "framework"
  ],
  "interfaces": [
    "cli",
    "tcl",
    "python",
    "cpp"
  ],
  "license": "ISC",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/YosysHQ/yosys",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://yosyshq.readthedocs.io/projects/yosys/en/latest/",
      "kind": "docs"
    }
  ],
  "related": [
    "symbiyosys",
    "eqy",
    "openroad"
  ],
  "also_in": [],
  "summary": [
    "Open synthesis suite: RTL to gate-level netlist with ABC; also the engine of formal flows.",
    "开源综合套件：RTL 到门级网表（内含 ABC）；也是形式验证流程的引擎。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具; Flow framework / 流程框架
- **Direction / 方向：** Logic Synthesis / 逻辑综合
- **Interfaces / 接口：** CLI / 命令行; Tcl / Tcl; Python / Python; C++ / C++
- **License / 许可证：** ISC
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Synthesis / 综合](../tags/synthesis.md) · [RTL / RTL](../tags/rtl.md) · [Formal verification / 形式验证](../tags/formal.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/YosysHQ/yosys)
- **Documentation / 文档：** [Documentation](https://yosyshq.readthedocs.io/projects/yosys/en/latest/)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [YosysHQ/yosys](https://github.com/YosysHQ/yosys) | 4,990 | 2026-12-18T13:40:10Z | 2026-12-18T14:23:01Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [SymbiYosys](../../resources/simulation-verification/symbiyosys.md)
- [eqy](../../resources/simulation-verification/eqy.md)
- [OpenROAD](../../resources/physical-design/openroad.md)
<!-- resource:end -->

## English

Yosys synthesizes Verilog RTL to gate-level netlists mapped to a target liberty library, with ABC for logic optimization. It is scriptable through .ys command files, Tcl, C++ and the pyosys Python bindings, and underpins SymbiYosys, eqy and the OpenROAD flow. SystemVerilog support is limited natively; pair with slang/Surelog front ends for complex SV.

## 简体中文

Yosys 将 Verilog RTL 综合为映射到目标 liberty 库的门级网表，逻辑优化由 ABC 完成。可通过 .ys 命令脚本、Tcl、C++ 与 pyosys Python 绑定驱动，是 SymbiYosys、eqy 和 OpenROAD 流程的基础。原生 SystemVerilog 支持有限，复杂 SV 需搭配 slang/Surelog 前端。
