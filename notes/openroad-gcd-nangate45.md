# OpenROAD 最小数字流程：gcd @ Nangate45（无 ORFS）

日期：2026-12-18

## 目标

不依赖 ORFS，用裸 Yosys + OpenROAD 命令走通 RTL → 综合 → 布局布线 → STA，验证本机工具链，记录 agent 直接调 CLI/Tcl 的可行路径和坑。

## 环境

- Yosys 0.69+24（oss-cad-suite，`/opt/oss-cad-suite/bin/yosys`）
- OpenROAD 26Q2-1164-g08f67ee5ec（`/usr/bin/openroad`，内置 OpenSTA）
- 设计/工艺数据：`~/project/github_project/OpenROAD/test/`（gcd_nangate45.v + Nangate45/）
- 工作目录：`/tmp/opencode/gcd-nangate45`

## 步骤

### 1. 综合（Yosys）

```bash
PDK=~/project/github_project/OpenROAD/test/Nangate45
yosys -p "read_liberty -lib $PDK/Nangate45_typ.lib; \
  read_verilog gcd_nangate45.v; synth -top gcd; \
  dfflibmap -liberty $PDK/Nangate45_typ.lib; \
  abc -liberty $PDK/Nangate45_typ.lib; \
  write_verilog -noattr gcd_netlist.v; stat"
```

### 2. 约束（gcd.sdc）

```tcl
create_clock [get_ports clk] -name core_clock -period 0.485
set_input_delay 0.1 -clock core_clock [get_ports {req_msg* req_val reset}]
set_output_delay 0.1 -clock core_clock [get_ports {req_rdy resp_msg* resp_rdy resp_val}]
```

### 3. 布局布线 + STA（flow.tcl，`openroad -exit flow.tcl`）

```tcl
set PDK /home/liubo/project/github_project/OpenROAD/test/Nangate45
read_lef $PDK/Nangate45_tech.lef
read_lef $PDK/Nangate45_stdcell.lef
read_liberty $PDK/Nangate45_typ.lib
read_verilog gcd_netlist.v
link_design gcd
read_sdc gcd.sdc
initialize_floorplan -utilization 40 -aspect_ratio 1 -core_space 2 \
  -site FreePDK45_38x28_10R_NP_162NW_34O
make_tracks
place_pins -hor_layers metal3 -ver_layers metal2
global_placement
detailed_placement
clock_tree_synthesis -buf_list {BUF_X4 BUF_X8 BUF_X16}
detailed_placement
global_route
detailed_route
report_checks -path_delay max -format full_clock_expanded
report_design_area
write_def gcd_out.def
write_verilog gcd_out.v
```

## 结果

- 网表 362 cells（35 个 DFF_X1），综合 <1s
- 面积 530 um²，利用率 42%
- 全流程（含布线）约 1 分钟内完成，exit=0
- WNS **-0.03ns（VIOLATED）**：FF → resp_msg[15] 输出路径。裸流程不做时序修复，属预期；ORFS 会在 CTS 后跑 `repair_design`/`repair_timing` 收敛
- 输出：gcd_out.def（250KB）、gcd_out.v（32KB）

## 坑（按遇到顺序）

1. **gcd_nangate45.v 直接例化 DFF_X1**：Yosys `synth` 报 "Module DFF_X1 not part of the design"。先 `read_liberty -lib` 把工艺库单元注册为黑盒即可。
2. **initialize_floorplan 必须给 `-site`**：否则 IFP-0035。site 名在 tech.lef 里查：`grep SITE Nangate45_tech.lef` → `FreePDK45_38x28_10R_NP_162NW_34O`。
3. **SDC 不能对 clk 本身设 input_delay**（STA-0441）。且此 OpenSTA 构建没有 `remove_from_collection` 命令，改为显式枚举非时钟端口。
4. **place_pins 前必须 `make_tracks`**：否则 PPL-0021 "Horizontal routing tracks not found"。层方向查 tech.lef DIRECTION（Nangate45: metal2 垂直 / metal3 水平）。
5. **CTS 后必须再跑一次 `detailed_placement`**：CTS 插入的 clock buffer 未合法化，detailed_route 报 DRT-0073 "No access point"。这是最隐蔽的一个。

## agent 视角备注

- 整条链只需 CLI + 文本脚本（.ys 命令串 / .sdc / .tcl），全部可由 agent 生成，无需 GUI。
- 结果解析：`report_checks`/`report_design_area` 是文本，需正则提取 slack/area；DEF/Verilog 输出可回读做二次分析。ORFS 的 metrics JSON 是更结构化的替代。
- 下一步：加 `repair_timing` 看时序收敛；换 sky130hd + open-pdks 数据重跑；对照 ORFS 的 gcd 示例脚本找差距。
