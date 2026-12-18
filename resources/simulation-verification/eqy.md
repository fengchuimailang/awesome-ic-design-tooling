# eqy — equivalence checking with Yosys

<!-- metadata
{
  "id": "eqy",
  "title": "eqy — equivalence checking with Yosys",
  "name": "eqy",
  "direction": "simulation-verification",
  "tags": [
    "formal",
    "equivalence",
    "verification"
  ],
  "types": [
    "tool"
  ],
  "interfaces": [
    "cli"
  ],
  "license": "ISC",
  "access": "open",
  "links": [
    {
      "label": "GitHub repository",
      "url": "https://github.com/YosysHQ/eqy",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://yosyshq.readthedocs.io/projects/eqy/en/latest/",
      "kind": "docs"
    }
  ],
  "related": [
    "yosys",
    "symbiyosys"
  ],
  "also_in": [],
  "summary": [
    "Equivalence checking with Yosys, e.g. pre/post-synthesis or before/after RTL refactoring.",
    "基于 Yosys 的等价性检查，如综合前后、RTL 重构前后对比。"
  ]
}
-->

<!-- resource:start -->
[English index](../../README.md) · [中文索引](../../README_zh.md) · [Direction](README.md) · [本方向](README_zh.md) · [Tags / 标签](../tags/README.md)

- **Type / 类型：** Tool / 工具
- **Direction / 方向：** Simulation, Verification and Formal / 仿真、验证与形式化
- **Interfaces / 接口：** CLI / 命令行
- **License / 许可证：** ISC
- **Access / 访问条件：** Open source / 开源
- **Tags / 标签：** [Formal verification / 形式验证](../tags/formal.md) · [Equivalence checking / 等价性检查](../tags/equivalence.md) · [Verification / 验证](../tags/verification.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/YosysHQ/eqy)
- **Documentation / 文档：** [Documentation](https://yosyshq.readthedocs.io/projects/eqy/en/latest/)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [YosysHQ/eqy](https://github.com/YosysHQ/eqy) | 73 | 2026-12-15T07:24:36Z | 2026-12-18T14:23:01Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Yosys](../../resources/synthesis/yosys.md)
- [SymbiYosys](../../resources/simulation-verification/symbiyosys.md)
<!-- resource:end -->

## English

eqy compares two designs partition-by-partition using Yosys and SMT backends, configured through a text .eqy file. It is the natural check after an agent refactors RTL or transforms a netlist, complementing simulation which only covers exercised cases.

## 简体中文

eqy 用 Yosys 与 SMT 后端按分区比较两个设计，通过文本 .eqy 文件配置。agent 重构 RTL 或变换网表后，它是自然的正确性检查手段，弥补仿真只覆盖已激励场景的不足。
