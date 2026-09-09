# 牦牛队

任务标识：`xueyuan_weather` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：条件不成立：状态条件：GetMap() =='xueyuan08'；条件不成立：状态条件：GetMap() =='xueyuan09'；Lua 语句内调用：BranchOpenStep('xueyuan_weather',0)（还需满足原代码条件）；来源 `src/app/story/event/xueyuan_maoniu.lua/1/1/2/imp_no/1/2/imp_no/8`

## 阶段 0 · 风风火火闯雪原咯

原任务名：牦牛队  
原交互题：

风风火火闯雪原咯

来源：`src/app/story/branch/xueyuan_weather_0.lua`

### 状态监听与完成检测

条件：状态条件：GetP('xueyuan_weather_change') == 0 and (GetMap() =='xueyuan08' or GetMap() =='xueyuan_icewind')

**满足后触发**

条件：状态条件：GetMap() =='xueyuan_icewind'

**条件成立**

事件：事件指令 · weather

事件：事件指令 · weather

→ 结束本次交互；后续需按条件再次触发

事件：事件指令 · weather

事件：事件指令 · weather

→ 结束本次交互；后续需按条件再次触发
