# 泰山山洞泉水涌出监视

任务标识：`taz_spring_JS` · 其他／待分类  
归属状态：已确认触发地图  
触发地图：山洞  
图鉴／事件参考归档：泰安镇  
涉及地图：泰安镇 / 山洞

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：（位于taz_hole2（5,7）附近） 且 （状态条件：GetP('first_hole2') == 1 and GetP('give_2337') == 2）；来源 `src/app/story/event/item_stonethrow.lua/10/4/2/imp_yes/5`

## 阶段 0 · 泰山山洞泉水涌出监视

原任务名：泰山山洞泉水涌出监视  
原交互题：



来源：`src/app/story/branch/taz_spring_JS_0.lua`

### 状态监听与完成检测

条件：状态条件：GetMap() ~= 'taz_hole2' and GetMap() ~= 'taz_hole2_2' and GetMap() ~= 'taz_hole2_3' and GetMap() ~= 'taz_hole2_4'

**满足后触发**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）
