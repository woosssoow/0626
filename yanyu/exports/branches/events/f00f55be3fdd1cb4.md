# src/app/story/event/jlg_sz1.lua

## 剧情段 1

**石桌**：这是一座岩石雕刻成的桌子，桌子表面落着点点飞雪。

**取玉杯** · 状态条件：GetBranchStep('jlg_qgtz') == 0  and GetP('jlg_qgtz_yubei1') ~= 1 and GetP('jlg_qg_lx1') ~= 1

**旁白**：石桌正中心摆着一盏玉杯，你伸手取走。

事件：状态更新（原文可查）

条件：（状态条件：GetP('jlg_qgtz_yubei1') == 1） 且 （状态条件：GetP('jlg_qgtz_yubei2') == 1） 且 （状态条件：GetP('jlg_qgtz_yubei3') == 1） 且 （状态条件：GetP('jlg_qgtz_win') ~= 1）

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('jlg_qgtz_cishu') >= 10 and GetSkillLevel ( 605 ) ==0

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 1**

> 提示：领悟技艺「御风隐形」

事件：状态更新（原文可查）

**原始分组 5**

→ 结束本次交互；后续需按条件再次触发

**返回**

→ 结束本次交互；后续需按条件再次触发

## 补充文本字段（含状态表达式）

> 提示：'石桌'
