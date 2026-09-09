# src/app/story/event/ly_xu_desk.lua

## 剧情段 1

**书桌**：这是一张靠在墙角的书桌，桌上放着笔墨纸砚，一遍是空白铺开的纸张，一遍是已经风干墨迹的各种地理记录，满满堆了一桌。

**江湖地志录** · 状态条件：GetBranchStep('explore_map')==-1

→ 穿插事件：src/app/story/event/book_explore_map01.lua · [事件全文](./9e5e320894b8abc8.md)

→ 转到本脚本第 1 段

**沧州地志** · 状态条件：GetBranchStep('hj_explore')==-1

→ 穿插事件：src/app/story/event/book_cangzhoudizhi.lua · [事件全文](./55756dc163baca3e.md)

→ 转到本脚本第 1 段

**大理地志** · 状态条件：GetP('nz_dl_map_reward')== 1

→ 穿插事件：src/app/story/event/book_dalidizhi.lua · [事件全文](./1cef3ea9da88e32f.md)

→ 转到本脚本第 1 段

**岁重手记** · 状态条件：GetBranchStep('ly_ldj') >= 0 or GetBranchStep('ly_ldj') == -1

→ 穿插事件：src/app/story/event/book_suichong.lua · [事件全文](./36e9bf291fbca8ac.md)

→ 转到本脚本第 1 段

**离开**

→ 结束本次交互；后续需按条件再次触发

**def**

→ 结束本次交互；后续需按条件再次触发

## 补充文本字段（含状态表达式）

> 提示：'书桌'
