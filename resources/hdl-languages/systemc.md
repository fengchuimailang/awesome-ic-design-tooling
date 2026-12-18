# SystemC — C++ system-level modeling library

<!-- metadata
{
  "id": "systemc",
  "title": "SystemC — C++ system-level modeling library",
  "name": "SystemC",
  "direction": "hdl-languages",
  "tags": [
    "rtl",
    "simulation"
  ],
  "types": [
    "language",
    "library"
  ],
  "interfaces": [
    "cpp"
  ],
  "license": "Apache-2.0",
  "access": "open",
  "links": [
    {
      "label": "Reference implementation",
      "url": "https://github.com/accellera-official/systemc",
      "kind": "repository"
    },
    {
      "label": "Accellera project site",
      "url": "https://systemc.org",
      "kind": "source"
    }
  ],
  "related": [
    "verilator"
  ],
  "also_in": [],
  "summary": [
    "Accellera C++ library for transaction-level and system modeling; synthesizable subset exists.",
    "Accellera C++ 库，用于事务级与系统建模；存在可综合子集。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** HDL language / HDL 语言; Library / 库
- **Direction / 方向：** HDL Languages and Generators / HDL 语言与生成器
- **Interfaces / 接口：** C++ / C++
- **License / 许可证：** Apache-2.0
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [RTL / RTL](../tags/rtl.md) · [Simulation / 仿真](../tags/simulation.md)

## Links / 相关链接

- **Repository / 仓库：** [Reference implementation](https://github.com/accellera-official/systemc)
- **Source / 原始来源：** [Accellera project site](https://systemc.org)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [accellera-official/systemc](https://github.com/accellera-official/systemc) | 701 | 2026-11-17T14:01:37Z | 2026-12-18T14:23:01Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Verilator](../../resources/simulation-verification/verilator.md)
<!-- resource:end -->

## English

SystemC is a C++ class library and simulation kernel for modeling hardware at transaction and system level (TLM), standardized by Accellera/IEEE 1666. A synthesizable subset maps to RTL, and commercial HLS tools accept SystemC input. Agents can use it for executable specifications above RTL; the reference implementation is Apache-2.0.

## 简体中文

SystemC 是 Accellera/IEEE 1666 标准化的 C++ 类库与仿真内核，用于事务级（TLM）与系统级建模。可综合子集可映射到 RTL，商业 HLS 工具也接受 SystemC 输入。agent 可用它编写 RTL 之上的可执行规格；参考实现为 Apache-2.0。
