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

## 2026-11-27 分类与安装探测修正

- 根因：`dsh-market-plus` 没有 `dsh.wind.skillGroup`，Desktop 的 Wind 插件发现逻辑只识别带 skillGroup 的包，因此 Profile 已安装但更新目录仍把在线行当作未安装，界面显示「安装」。
- 修复：Desktop 将 `dsh-market-plus` 识别为内置 `tool` 插件；本地发现不依赖 skillGroup。
- 新分类：插件页增加「官方工具」，市场 item id 改为 `tool.dsh-market-plus`，不再出现在「官方业务」。
- 去除左侧入口：插件源码不再声明 sidebar 支持；Desktop 启动时同步修正 `.dsh-market/state.json`，关闭设置页与侧栏入口，仅保留插件页 tab。
- 验证：Desktop typecheck 通过；profile、wind scenario、client business、plugin updates 关联测试 124 项通过；插件 sidebar-entry / primitives-guard 29 项通过。

- 追加：市场 installed/updates 数据源新增 `readThirdPartyInstalled`，只保留社区插件与市场自身识别行；声明 `dsh.wind` 的官方业务/知识库/工具插件及 IM/Cron 内置包不再出现在第三方市场的管理列表。
- 验证：插件 typecheck 通过；profile/updates 314 项测试通过。

- 实测当前 `~/.windchat/profiles/desktop`：`discoverInstalledWindPlugins` 已返回 `dsh-market-plus@0.1.1`，`pluginKind=tool`、`enabled=true`，不再被当成未安装的在线行。
- 实测 `readThirdPartyInstalled` 对该 Profile 仅保留 `dsh-market-plus` 与社区插件 `@michengai/dsh-skills-manager`；官方业务、知识库、IM、Cron、工具插件均被排除。
