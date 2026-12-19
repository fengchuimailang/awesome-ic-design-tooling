# SymbiYosys (sby) — Yosys-based formal verification front-end

<!-- metadata
{
  "id": "symbiyosys",
  "title": "SymbiYosys (sby) — Yosys-based formal verification front-end",
  "name": "SymbiYosys",
  "direction": "simulation-verification",
  "tags": [
    "formal",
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
      "url": "https://github.com/YosysHQ/sby",
      "kind": "repository"
    },
    {
      "label": "Documentation",
      "url": "https://yosyshq.readthedocs.io/projects/sby/en/latest/",
      "kind": "docs"
    }
  ],
  "related": [
    "yosys",
    "eqy"
  ],
  "also_in": [],
  "summary": [
    "Formal verification front-end for Yosys flows: BMC, k-induction and cover with SMT backends.",
    "Yosys 形式验证流程前端：BMC、k-induction 与 cover，后端接 SMT solver。"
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
- **Tags / 标签：** [Formal verification / 形式验证](../tags/formal.md) · [Verification / 验证](../tags/verification.md)

## Links / 相关链接

- **Repository / 仓库：** [GitHub repository](https://github.com/YosysHQ/sby)
- **Documentation / 文档：** [Documentation](https://yosyshq.readthedocs.io/projects/sby/en/latest/)

## Repository activity / 仓库动态

| Repository / 仓库 | Stars | Last push (UTC) / 最近推送 | Fetched (UTC) / 采集时间 | Status / 状态 |
| --- | ---: | --- | --- | --- |
| [YosysHQ/sby](https://github.com/YosysHQ/sby) | 580 | 2026-12-15T07:24:07Z | 2026-12-19T00:23:13Z | Snapshot / 快照 |

Stars and push times are GitHub API snapshots. A push may update any branch and does not establish a functional release or tool quality.

Stars 与推送时间来自 GitHub API 快照；推送可能涉及任一分支，不代表发布了新功能，也不代表工具质量。

## Related resources / 相关资源

- [Yosys](../../resources/synthesis/yosys.md)
- [eqy](../../resources/simulation-verification/eqy.md)
<!-- resource:end -->

## English

SymbiYosys drives bounded model checking, k-induction and cover checks from a plain-text .sby configuration plus SVA-style properties, using Yosys for synthesis and SMT solvers (Boolector, Yices, Z3) as backends. The text-only configuration and logs are easy for agents to generate and parse.

## 简体中文

SymbiYosys 用纯文本 .sby 配置加 SVA 风格属性驱动 BMC、k-induction 与 cover 检查，经 Yosys 综合后交给 SMT solver（Boolector/Yices/Z3）。纯文本配置与日志便于 agent 生成和解析。
