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

## 2026-11-30 官方工具分类、Photoshot 与运行态复验

### 代码与文档

- `dsh-plugin-photoshot@0.1.1` 从 `business` 改为 `tool`，增加 `pluginLabel=Photoshot 图片编辑`，并更新结构测试、Bundle wiring、README 和 GUIDE。
- `dsh-plugin-huace-programming@0.7.2` 的 `buddy-my-plugin-manager` 与 `wind-buddy-plugin-development` 已覆盖业务、官方工具和知识库三类插件。
- `aigc-wind-chat` 的插件目录、管理端、公开插件广场、使用统计和插件研发 Wiki 已支持独立 `tool` 分类。
- `aigc-wind-chat/resources/plugin-manager` 下的两个管理 Skill 已区分三类插件；本地 `buddy-plugin-manager` 与 `wind-buddy-plugin-development` 同步更新。
- `dsh-market-plus` 源码版本为 `0.1.2`，已声明 `dsh.wind.pluginType=tool` 和 `pluginLabel=三方插件市场`。

### 验证

- Desktop profile、plugin updates、官方工具分类和 dsh-market-plus 兼容测试：4 个文件、91 passed。
- `dsh-plugin-photoshot`：`corepack yarn check` 通过；4 个测试文件、7 passed；bundle wiring、Client Loader 和 clean-profile Loader state=2 通过；验证 ZIP 26 个文件。
- `dsh-plugin-huace-programming`：`corepack yarn check` 通过；6 个测试文件、29 passed；bundle wiring（skills=4、tabs=4）和 Client Loader 通过。
- `aigc-wind-chat`：后端插件/统计测试 28 passed；前端 170 passed。
- 五个仓库 `git diff --check` 通过。
- 当前运行中的有风 Buddy 2.0.81 只读验收：插件页显示「官方业务 13 / 官方工具 1 / 知识库 4 / 三方插件市场」；「官方工具」中显示「三方插件市场」和「官方工具已启用」；市场页显示 `dsh-market-plus` v0.1.1。

### 生产市场只读核对

- `GET /api/me`：`is_superuser=true`。
- `GET /api/admin/plugins` 与公开目录一致：`market-plus` 当前 `latest_version=0.1.1`、`plugin_kind=business`，ZIP SHA-256 为 `457cd9f82c0c8d3301aafb42e12ae7ab8cb699b6b23b815035516bd95b23bc59`。
- `photoshot` 当前 `latest_version=0.1.0`、`plugin_kind=business`，ZIP SHA-256 为 `9b7ba1e8e57210c114c306377109ded2d1fc7dab462362e04dd4c9363b5d5a44`。
- 结论：线上仍运行旧版后端/旧类型；必须先部署支持 `tool` 的 aigc-wind-chat，再迁移两个插件的类型并发布新版本。

### 生产部署与发布结果（同日完成）

- `aigc-wind-chat` 提交 `f739f55` 已推送并部署到生产；部署前完成 PostgreSQL 备份，后端 3 个 API replica 健康，IM sync worker 运行。
- 生产插件广场已验证显示「官方业务 12 / 官方工具 2 / 知识库 4」；「官方工具」包含 `三方插件市场@0.1.2` 和 `Photoshot 图片编辑@0.1.1`。
- `market-plus` 已迁移为 `tool`，`latest_version=0.1.2`，ZIP SHA-256 `57d032b79239b3829c9edd1c8caf585cf28acee0491508bd397f2b18a5274b0d`。
- `photoshot` 已迁移为 `tool`，`latest_version=0.1.1`，ZIP SHA-256 `b178cbdc7b56a92e50d49420886017c4f742835f76036a75aee6a89613000860`。
- `dsh-market-plus@0.1.2` 同时上传了 `.tgz` 内置依赖包，SHA-256 `55e45fcea5cfd326ced99b628c97ee32a2dcbbda7f04d10848270b9d510df4ab`，供 Desktop 直接安装。
- `dsh-plugin-huace-programming@0.7.2` 已发布，ZIP SHA-256 `df434536fe6cb5e2d41094fb6d7c58a7b608f10ba5a98d63a4ca4c868cafd694`，包含业务/官方工具/知识库三类插件的管理与研发 Skill 说明。
- `windchat-buddy` 已提交并推送 `372baec`：内置依赖切到 `dsh-market-plus@0.1.2`，四分类 tab 宽度改为 `720px`；Desktop 目标测试 139 passed、1 skipped，build 与 typecheck 通过。

### 当时仍待执行

- 真实 Profile 的旧 `dshmarket` 目录和 pnpm lock 条目可在下一次本地安装后继续清理。
- Desktop 客户端打包、签名、安装与发布仍由用户另行发起。

## 2026-11-30 dsh-market-plus 与上游 dsh-market 分离

- `dsh-market-plus@0.1.3`：插件 ID 固定为 `market-plus`，与上游 `dsh-market` / `dshmarket` 包名和入口分离。
- Profile 同时存在 `dsh-market-plus` 与上游市场时，`dsh-market-plus` 作为当前市场运行；Desktop 保留上游依赖与安装状态，但过滤其 Loader 层，避免两套 `/dsh-market/*` 路由冲突。
- 上游市场会出现在 `dsh-market-plus` 的「已安装」列表，可像普通插件一样卸载；`dsh-market-plus` 自身仍只能通过专用 self-uninstall 入口或 CLI 移除。
- 面板右上角已移除 `dsh-market` 仓库引用与「申请收录插件」跳转，仅保留版本/更新状态。
- 验证：`dsh-market-plus` 全量测试 `4351 passed / 3 skipped`；Desktop 全量测试 `2076 passed / 4 skipped`；双方 typecheck 与 build 通过。
- 发布：`market-plus@0.1.3`，ZIP SHA-256 `5c4c8d0cad956779c5e8619d5066822c831e3a73a238a3411690c96c255e86ca`；tgz SHA-256 `632f23547540d1d082a13ea2f9afb4ffce96b7bba0ab2f8d047a9dc765d90d80`。
- 代码提交：`dsh-market-plus` `c144c41`；`windchat-buddy` Desktop 提交 `9c5dacc`。

## 2026-11-30 dsh-market-plus 可探测上游市场并改用官方更新口径

- `dsh-market-plus@0.1.4`：`readThirdPartyInstalled` 现在同时从 `dependencies` 与 `dsh.profile.bundles` 探测 `dshmarket` / `dsh-market`，覆盖旧 Desktop 只写 bundle、不写依赖的 Profile。
- 自身更新检查不再读取 npm 的落后 `latest`，改为读取有风 Buddy OSS 官方发布清单 `manifest.json`，并使用同一官方版本对应的 `.tgz` 安装包执行更新。
- 开发中的 `link:` 市场仍保留本地开发语义，不会被官方发布自动替换。
- 验证：`dsh-market-plus` typecheck、build、全量测试通过（135 passed files / 1 skipped；4356 passed / 3 skipped tests）；`windchat-buddy` Desktop typecheck、build 与相关回归测试通过。
- 发布：`market-plus@0.1.4`，ZIP SHA-256 `9c058b85f408899e7b7a83ffa7f28fa8df93d37d63d47d67109bab483f0cbedf`；tgz SHA-256 `543908a8177832099a0649f7f5f77efce32033241993870b24f4e4e67f925af2`。
- 线上回读：`market-plus` 状态 `published`、`latest_version=0.1.4`、`plugin_kind=tool`；ZIP 与 tgz 均位于固定 OSS 路径。
- Desktop 合并提交：`713ff86`，已推送 `origin/main`，取消 `dsh-market-plus` 的内置依赖。
