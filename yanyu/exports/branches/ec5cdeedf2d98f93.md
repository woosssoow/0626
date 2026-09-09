# 化玄十四剑

任务标识：`taiyi_hxsyj` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：太乙山  
涉及地图：太乙山

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/branch/taiyi_zhenpai_huaxuan_1.lua/1/4`
- 显式开启调用：状态条件：GetWuGongMaxChong(101,21390) >= 7 and GetWuGongMaxChong(101,21390) <= 9；来源 `src/app/story/event/taiyi_taijitai.lua/7/4/2/imp_yes/1/2/2/5`

## 阶段 0 · 化玄十四剑

原任务名：化玄十四剑  
原交互题：



来源：`src/app/story/branch/taiyi_hxsyj_0.lua`

### 状态监听与完成检测

条件：状态条件：GetWuGongChong(101,21390) >= 10 and GetWXXW ( 101, 3)  >= 330

**满足后触发**

事件：状态更新（原文可查）
