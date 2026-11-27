# dsh-market-plus 执行记录

## 2026-11-27

### 已完成

- 读取上游 `dsh-market` `v1.82.0` 源码与 Desktop 当前插件页补丁。
- 确认上游已有 `plugins.tab` 客户端贡献逻辑，当前宿主 `0.2.0-rc.2` 的插件页补丁尚未声明该 slot。
- 通过 GitHub 创建 fork：`petterobam/dsh-market-plus`。
- 克隆到 `windchat-buddy-plugins/dsh-market-plus`，保留 `origin` 与 `upstream`。
- 创建 Kairn 执行任务：`task-codex-20261127-dsh-market-plus-create-v1`。

### 待执行

- 身份改造、tab 接入、构建、发布、Desktop 默认依赖与本地打包验收。


### 插件阶段完成

- 包名、Loader row、Client bundle id 改为 `dsh-market-plus@0.1.0`。
- 保留上游 `/dsh-market/*` 路由、`.dsh-market/` 状态目录与数据源，兼容自更新识别。
- 市场 tab 标签改为「三方插件市场」，英文为 `Third-party Market`。
- 增加 `GUIDE.md`、发布脚本包装、干净 Profile Loader smoke。
- Desktop ui-plugin-manager 补丁增加 `plugins.tab` slot、第三个 tab，并将 `dsh-market-plus` 从通用已安装/官方列表隐藏。
- 插件测试：134 passed / 1 skipped files；4347 passed / 3 skipped tests。
- 发布 ZIP：`dist/dsh-market-plus-0.1.0.zip`，1,193,211 bytes，161 个普通文件，无目录 entry / symlink。
- SHA-256：`ef69286382925b20ad7c669bee43a99e3dbb50d159181668c00bcf54bbfba3e3`。
- 市场插件 ID：`market-plus`；状态：`published`；版本：`0.1.0`；通道：`stable`；平台：darwin / win32 / linux；最低 Desktop：`2.0.79`。
- OSS：https://aigc-oss.huacemedia.com/upload/wind-chat/plugins/dsh-market-plus/0.1.0.zip
- 重新下载 OSS ZIP 后 SHA-256 与发布记录一致，ZIP 完整性检查通过。
