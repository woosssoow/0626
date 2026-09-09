# 跑商的送信脚本

任务标识：`faction_bizmessage` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/event/faction_calculation.lua/97/11`

## 阶段 0 · 跑商的送信脚本

原任务名：跑商的送信脚本  
原交互题：



来源：`src/app/story/branch/faction_bizmessage_0.lua`

### 状态监听与完成检测

条件：状态条件：GetP('income_biz')<0 and GetP('biz_out_faction') == 3

**满足后触发**

**来信**
{
  "json": "SetP('biz_out_faction',4)",
  "sender": "帮会行商",
  "title": "见信好，虽说我已尽商人之本份，但奈何行情多变，本次货运亏损了一些银两，具体情况还请回帮会贸易站细说。"
}

■ 关闭支线（原指令 branchClose）：faction_bizmessage

条件：状态条件：GetP('income_biz')>=0 and GetP('biz_out_faction') == 3

**满足后触发**

**来信**
{
  "json": "SetP('biz_out_faction',4)",
  "sender": "帮会行商",
  "title": "见信好，侠士不但武艺高超，没想到对于经商之道也有钻研，本次商贸有所获益，具体情况还请回帮会贸易站细说。"
}

■ 关闭支线（原指令 branchClose）：faction_bizmessage

### 补充文本字段（含状态表达式）

> 提示：帮会行商

> 提示：见信好，虽说我已尽商人之本份，但奈何行情多变，本次货运亏损了一些银两，具体情况还请回帮会贸易站细说。

> 提示：见信好，侠士不但武艺高超，没想到对于经商之道也有钻研，本次商贸有所获益，具体情况还请回帮会贸易站细说。
