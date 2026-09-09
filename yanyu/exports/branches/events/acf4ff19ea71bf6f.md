# src/app/story/fun/50315_2.lua

## 剧情段 1

**马夫**：客官既然有此地图，小的可带领前往河间未同官道之处。

**茅津渡**

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

**河间驿**

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

**石佛口** · 状态条件：GetBranchStep('hj_zx')>=149 and GetBranchStep('hj_zx')<=272

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

**黄河口** · 状态条件：GetBranchStep('hj_zx')>=305 or GetBranchStep('hj_zx')==-1

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

**花海** · 状态条件：GetBranchStep('hj_zx') >=228 or GetBranchStep('hj_zx')==-1

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

**天坛峰** · 状态条件：GetBranchStep('hj_zx') >=239 or GetBranchStep('hj_zx')==-1

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

**离开**

→ 结束本次交互；后续需按条件再次触发
