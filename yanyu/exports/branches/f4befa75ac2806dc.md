# 追查盗贼

任务标识：`js_landlord` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：凤鸣集

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/branch/fmz_shenliangyu_0.lua/2/3`

## 阶段 0 · 追查盗贼

原任务名：追查盗贼  
原交互题：



来源：`src/app/story/branch/js_landlord_0.lua`

### 状态监听与完成检测

条件：状态条件：GetClockOld() >= 9 and GetClockOld() <= 12

**满足后触发**

事件：人物离开

→ 进入支线阶段：js_landlord / 1


## 阶段 1 · 营救良玉

原任务名：营救良玉  
原交互题：



来源：`src/app/story/branch/js_landlord_1.lua`

### 状态监听与完成检测

条件：状态条件：GetClockOld() >=1 and GetClockOld() < 9

**满足后触发**

事件：人物返回

条件：状态条件：GetP('qgp_30969')<2

**条件成立**

→ 进入支线阶段：js_landlord / 0

事件：状态更新（原文可查）
