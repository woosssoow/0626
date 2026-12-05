# 项目记忆与发布规范（MUD 策划工具）

## 版本号递增规则（强制）

每次更新 `quest/jiuzhou-map-atlas-mac`（MUD 策划工具）完成后，版本号必须按以下规则 **末位 +1**：

- 格式为 `A.B.C`（例如 `6.86.8` → `6.86.9`）。
- **最后一位 `C` 为十进制**（`0～9`）：满 10 向中间位 `B` 进 1，末位归 0（例如 `6.86.9` → `6.87.0`）。
- **前两位 `A`、`B` 均为百进制**（`0～99`）：中间位 `B` 满 100 向首位 `A` 进 1，中间位归 0（例如 `6.99.9` → `7.0.0`）。
- 以下三处版本号必须保持完全一致：
  1. `quest/jiuzhou-map-atlas-mac/package.json` 的 `version`
  2. `quest/jiuzhou-map-atlas-mac/package-lock.json` 的根 `version` 与 `packages[""].version`
  3. `quest/jiuzhou-map-atlas-mac/assets/jiuzhou-map-atlas.html` 右上角 `<span class="app-global-version" ...>版本 A.B.C</span>`

## 更新后必须重新打包并安装（强制）

每次功能更新或修复测试通过后，**不能只停留在源码修改**，必须自动完成重新打包与本机安装：

1. 在 `quest/jiuzhou-map-atlas-mac` 运行 `npm test` 确认全部单元测试通过。
2. 按上述规则将版本号末位 +1 并同步三处版本文件。
3. 清理 `dist/` 下的旧版本构建产物，执行 `npm run dist` 生成最新的 arm64 DMG 与 `.app`。
4. 退出正在运行的旧版 `MUD 策划工具` 进程，直接覆盖安装到 `/Applications/MUD 策划工具.app`（不保留旧 `.app` 副本）。
5. 核对 `/Applications/MUD 策划工具.app/Contents/Info.plist` 中的 `CFBundleShortVersionString` 与目标版本号一致，并重新启动应用。
