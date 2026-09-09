# src/app/story/event/a_test.lua

## 剧情段 1

条件：状态条件：GetP('chunjie_c1_end')==0

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('h', 'temp') <= 2087

**条件满足时执行（循环次数由游戏状态决定）**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：ly_chunjie1

→ Lua 内支线跳转（条件见原文）：ly_chunjie1 / 0

→ Lua 内支线跳转（条件见原文）：ly_chunjie1 / 0

条件：状态条件：GetP('chunjie_c2_end')==0

**条件成立**

条件：状态条件：GetBranchStep('emei_kkzd')<0

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：ly_chunjie2

→ Lua 内支线跳转（条件见原文）：ly_chunjie2 / 0

→ Lua 内支线跳转（条件见原文）：ly_chunjie2 / 0

**条件不成立**

条件：状态条件：NpcExist (30970,'fmz',18,23)

**条件成立**

事件：人物离开

事件：人物出现或移动

**条件不成立**

事件：人物出现或移动

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：ly_chunjie2

→ Lua 内支线跳转（条件见原文）：ly_chunjie2 / 0

→ Lua 内支线跳转（条件见原文）：ly_chunjie2 / 8

条件：状态条件：GetP('chunjie_c3_end')==0

**条件成立**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：ly_chunjie3

→ Lua 内支线跳转（条件见原文）：ly_chunjie3 / 0

→ Lua 内支线跳转（条件见原文）：ly_chunjie3 / 0

条件：状态条件：GetP('chunjie_c4_end')==0

**条件成立**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：ly_chunjie4

→ Lua 内支线跳转（条件见原文）：ly_chunjie4 / 0

→ Lua 内支线跳转（条件见原文）：ly_chunjie4 / 0

条件：状态条件：GetP('chunjie_c5_end')==0

**条件成立**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：ly_chunjie5

→ Lua 内支线跳转（条件见原文）：ly_chunjie5 / 0

→ Lua 内支线跳转（条件见原文）：ly_chunjie5 / 0

条件：状态条件：GetP('chunjie_c6_end')==0

**条件成立**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：ly_chunjie6

→ Lua 内支线跳转（条件见原文）：ly_chunjie6 / 0

→ Lua 内支线跳转（条件见原文）：ly_chunjie6 / 0

条件：状态条件：GetP('chunjie_c7_end')==0

**条件成立**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：ly_chunjie7

→ Lua 内支线跳转（条件见原文）：ly_chunjie7 / 0

→ Lua 内支线跳转（条件见原文）：ly_chunjie7 / 0
