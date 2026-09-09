# 牦牛队

任务标识：`xueyuan_maoniu_move` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：念可雪原

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：状态条件：GetMaoniuPosX() == 24 and GetMaoniuPosY() == 24 or (GetMaoniuPosX() == 8 and GetMaoniuPosY() == 5)；状态条件：GetMaoniuState() == 'wait'；Lua 语句内调用：BranchOpenStep( 'xueyuan_maoniu_move' ,0)（还需满足原代码条件）；来源 `src/app/story/event/xueyuan_maoniu.lua/1/3/2/imp_yes/1/2/2/2`
- 显式开启调用：条件不成立：位于xueyuan08（24,24）附近；Lua 语句内调用：BranchOpenStep( 'xueyuan_maoniu_move' ,0)（还需满足原代码条件）；来源 `src/app/story/event/xy_maoniu_event1.lua/1/11/2/win/8/2/imp_no/4`
- 显式开启调用：条件不成立：位于xueyuan08（24,24）附近；Lua 语句内调用：BranchOpenStep( 'xueyuan_maoniu_move',0)（还需满足原代码条件）；来源 `src/app/story/event/xy_maoniu_event2.lua/1/10/2/5/10/2/imp_no/3`
- 显式开启调用：条件不成立：位于xueyuan08（24,24）附近；Lua 语句内调用：BranchOpenStep( 'xueyuan_maoniu_move',0)（还需满足原代码条件）；来源 `src/app/story/event/xy_maoniu_event3.lua/1/22/2/imp_no/4`
- 显式开启调用：条件不成立：位于xueyuan08（24,24）附近；Lua 语句内调用：BranchOpenStep( 'xueyuan_maoniu_move' ,0)（还需满足原代码条件）；来源 `src/app/story/event/xy_maoniu_event4.lua/1/18/2/win/9/2/imp_no/4`
- 显式开启调用：条件不成立：位于xueyuan08（24,24）附近；Lua 语句内调用：BranchOpenStep( 'xueyuan_maoniu_move',0)（还需满足原代码条件）；来源 `src/app/story/event/xy_maoniu_event5.lua/1/11/2/imp_no/4`

## 阶段 0 · 风风火火闯雪原咯

原任务名：牦牛队  
原交互题：

风风火火闯雪原咯

来源：`src/app/story/branch/xueyuan_maoniu_move_0.lua`

### 状态监听与完成检测

条件：状态条件：GetMap() =='xueyuan08'

**满足后触发**

条件：状态条件：MaoniuDistance() > 3

**条件成立**

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/xueyuan_maoniu.lua · [事件全文](events/4bf05cf51a257d90.md)

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetMaoniuPosX() ==15 and GetMaoniuPosY() == 24） 且 （状态条件：GetP('maoniu_event1')==0）

**条件成立**

> 提示：牦牛队忽得停下了

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：xueyuan_maoniu_move

事件：状态更新（原文可查）

条件：位于xueyuan08（15,24）附近

**条件成立**

→ 穿插事件：src/app/story/event/xy_maoniu_event1.lua · [事件全文](events/093061564e4e8f9c.md)

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetMaoniuPosX() ==8 and GetMaoniuPosY() == 18） 且 （状态条件：GetP('maoniu_event2')==0）

**条件成立**

> 提示：牦牛队忽得停下了

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：xueyuan_maoniu_move

事件：状态更新（原文可查）

条件：位于xueyuan08（8,18）附近

**条件成立**

→ 穿插事件：src/app/story/event/xy_maoniu_event2.lua · [事件全文](events/c31ad1e22dbb7026.md)

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetMaoniuPosX() ==18 and GetMaoniuPosY() ==8） 且 （状态条件：GetP('maoniu_event3')==0）

**条件成立**

> 提示：牦牛队忽得停下了

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：xueyuan_maoniu_move

事件：状态更新（原文可查）

条件：位于xueyuan08（18,8）附近

**条件成立**

→ 穿插事件：src/app/story/event/xy_maoniu_event3.lua · [事件全文](events/fbb1925fe4440ca8.md)

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetMaoniuPosX() ==15 and GetMaoniuPosY() ==2） 且 （状态条件：GetP('maoniu_event4')==0）

**条件成立**

> 提示：牦牛队忽得停下了

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：xueyuan_maoniu_move

事件：状态更新（原文可查）

条件：位于xueyuan08（15,2）附近

**条件成立**

→ 穿插事件：src/app/story/event/xy_maoniu_event4.lua · [事件全文](events/5fa398ca1e346946.md)

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetMaoniuPosX() ==15 and GetMaoniuPosY() ==5） 且 （状态条件：GetP('maoniu_event5')==0）

**条件成立**

> 提示：牦牛队忽得停下了

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：xueyuan_maoniu_move

事件：状态更新（原文可查）

条件：位于xueyuan08（15,5）附近

**条件成立**

→ 穿插事件：src/app/story/event/xy_maoniu_event5.lua · [事件全文](events/400d45262bdba128.md)

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetMaoniuPosX() ==8 and GetMaoniuPosY() ==5） 且 （状态条件：GetP('maoniu_event6')==0）

**条件成立**

> 提示：牦牛队高兴得哞哞直叫！

> 提示：你们穿越了念可雪原！

事件：状态更新（原文可查）

条件：状态条件：MaoniuDistance() > 2

**条件成立**

> 提示：危险！不要远离牦牛队

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetMaoNiuStep() + GetP('xueyuan_maoniu_add') - GetP('xueyuan_maoniu_grass') > 30 and GetP('xueyuan_maoniu_state') == 0 and GetP('xueyuan_maoniu_auto') == 0

**条件成立**

> 提示：牦牛们的体力似乎开始下降了

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetMaoNiuStep() + GetP('xueyuan_maoniu_add') - GetP('xueyuan_maoniu_grass') > 60 and GetP('xueyuan_maoniu_state') == 1 and GetP('xueyuan_maoniu_auto') == 0

**条件成立**

> 提示：牦牛们的步伐开始慢了下来

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetMaoNiuStep() + GetP('xueyuan_maoniu_add') - GetP('xueyuan_maoniu_grass') >= 100 and GetP('xueyuan_maoniu_auto') == 0

**条件成立**

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/xueyuan_maoniu.lua · [事件全文](events/4bf05cf51a257d90.md)

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetMaoniuPosX() == 15 and GetMaoniuPosY() == 17） 或 （状态条件：GetMaoniuPosX() == 18 and GetMaoniuPosY() == 7）

**条件成立**

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/xueyuan_maoniu.lua · [事件全文](events/4bf05cf51a257d90.md)

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetMaoniuPosY() == 6 and ( GetMaoniuPosX() >= 9 and GetMaoniuPosX() <= 10 )） 或 （状态条件：GetMaoniuPosX() == 10 and GetMaoniuPosY() == 7） 或 （状态条件：GetMaoniuPosX() == 10 and ( GetMaoniuPosY() >= 9 and GetMaoniuPosY() <= 11 )） 或 （状态条件：GetMaoniuPosY() == 12 and ( GetMaoniuPosX() >= 4 and GetMaoniuPosX() <= 10 )）

**条件成立**

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/xueyuan_maoniu.lua · [事件全文](events/4bf05cf51a257d90.md)

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetMaoniuPosX() >= 11 and GetMaoniuPosX() <= 15 and GetMaoniuPosY() >= 6 and GetMaoniuPosY() <= 7） 或 （状态条件：GetMaoniuPosX() >= 11 and GetMaoniuPosX() <= 16 and GetMaoniuPosY() >= 8 and GetMaoniuPosY() <= 11） 或 （状态条件：GetMaoniuPosX() >= 18 and GetMaoniuPosX() <= 23 and GetMaoniuPosY() >= 14 and GetMaoniuPosY() <= 16） 或 （状态条件：GetMaoniuPosX() >= 19 and GetMaoniuPosX() <= 25 and GetMaoniuPosY() >= 9 and GetMaoniuPosY() <= 13）

**条件成立**

条件：状态条件：GetP('xueyuan_maoniu_xuedui') == 0

**条件成立**

> 提示：牦牛们走进了厚重的积雪中行动困难

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

条件：状态条件：GetP('xueyuan_maoniu_xuedui') == 1

**条件成立**

> 提示：牦牛们走出了厚厚的积雪

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetMaoniuPosX() == 24 and GetMaoniuPosY() == 24 and GetP('xueyuan_maoniu_loc') == 2

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：xueyuan_maoniu_move

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetMaoniuPosX() == 8 and GetMaoniuPosY() == 5 and GetP('xueyuan_maoniu_loc') == 1

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：xueyuan_maoniu_move

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

### 补充文本字段（含状态表达式）

> 提示：SetPStr('xueyuan_maoniu_statetext','步履维艰') SetP('xueyuan_maoniu_speed',6) SetP('xueyuan_maoniu_state',2)

> 提示：SetPStr('xueyuan_maoniu_statetext','略显疲惫') SetP('xueyuan_maoniu_speed',8) SetP('xueyuan_maoniu_state',1)
