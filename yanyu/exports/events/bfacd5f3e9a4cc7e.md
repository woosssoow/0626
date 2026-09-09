# 关联事件：src/app/story/event/jw_attack.lua

> 原脚本完整段落；具体发生条件以调用位置与本脚本条件为准。

## 剧情段 1

**当前交谈对象**：嗯？阁下这是何意，此地为剑王阁！可不是什么肆意妄为的地方！你要与我剑王阁为敌吗！？

**是又怎样**

→ 转到本脚本第 2 段

**开个玩笑**

**当前交谈对象**：这等事，开不得玩笑。

→ 结束本次交互；后续需按条件再次触发

## 剧情段 2

**当前交谈对象**：放肆，竟然敢来我剑王阁撒野！

条件：状态条件：GetChatTo()==40830 or GetChatTo()==40831 or GetChatTo()==40832 or GetChatTo()==40833 or GetChatTo()==40834 or GetChatTo()==40835 or GetChatTo()==40740

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetChatTo()==40660 or GetChatTo()==40670 or GetChatTo()==40680 or GetChatTo()==40700 or GetChatTo()==40710 or GetChatTo()==40720

**条件成立**

事件：状态更新（原文可查）

战斗：战斗对象见原文

**战斗胜利**


→ 穿插事件 `src/app/story/event/general_win.lua` · [展开事件全文](./83fc1ba2ff8d4057.md)

事件：状态更新（原文可查）

**战斗失败**

事件：进入战败处理

→ 结束本次交互；后续需按条件再次触发
