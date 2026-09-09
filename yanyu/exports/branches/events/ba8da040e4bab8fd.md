# src/app/story/event/ly_dyzhuanyi_cf.lua

## 剧情段 1

条件：状态条件：GetBranchStep ('ly_danyaozhuanyi')== -2 and GetBranchStep ('ly_xiuweizhuanyi')== -1 and GetP('unlock_duyao')==1 and GetServerP('limit_bran25_5dyzy') ==0

**条件成立**

> 提示：无名老者喊住了你

**无名老者**：小友！留步！

**无名老者**：老夫近来得了个好宝贝，想找小友一起瞧瞧！

> 提示：去找无名老者！

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ly_danyaozhuanyi / 0

→ Lua 内支线跳转（条件见原文）：ly_danyaozhuanyi / 0
