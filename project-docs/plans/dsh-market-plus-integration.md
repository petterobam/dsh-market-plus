# dsh-market-plus 三方插件市场：规划与验收

- 状态：执行中（代码与运行态已验收，待提交、发布和本地安装）
- 创建日期：2026-11-27
- 上游：`git@github.com:dsh-market/dsh-market.git`（基线 `v1.82.0` / `18004a1`）
- Fork：`git@github.com:petterobam/dsh-market-plus.git`
- 本地位置：`/Users/oyjie/.openclaw/workspace/codes/windchat-buddy-plugins/dsh-market-plus`
- 插件包名：`dsh-market-plus`
- 产品名称：`三方插件市场`
- 目标宿主：有风 Buddy `2.0.79` 及其后续版本

## 1. 目标

1. 保留 `dsh-market` 的目录源、搜索、安装、更新、恢复、设置和原厂面板内容。
2. 将插件作为独立仓库维护，不把业务源码直接并入 `windchat-buddy` 或 `deepseek-harness`。
3. 在「插件」页面提供「三方插件市场」tab，位置在「知识库」右侧。
4. 不再把市场作为左侧「插件市场」菜单的默认入口；设置页入口和左侧入口仅在用户显式开启时保留（如宿主能力允许）。
5. 发布到有风 Buddy 插件市场，并记录版本、校验值、OSS URL 和市场返回状态。
6. 让有风 Buddy 默认装载 `dsh-market-plus`，卸载旧官方 `dshmarket` 的默认入口。
7. 完成本地打包与启动验收，保留截图、日志、测试和回滚证据。

## 2. 非目标

- 本阶段不改造市场的数据源、卡片信息架构、搜索算法或安装链路。
- 不复制或重建 `dsh-market` 上游历史；fork 保留 upstream 关系和 MIT 许可。
- 不修改 `deepseek-harness/` 上游子模块源码；宿主适配通过 Desktop 自有补丁和插件 slot 完成。
- 不把永久 Access Key、OSS Secret 或本地签名材料写入仓库、文档、日志或提交。

## 3. 关键现状与约束

- 有风 Buddy 当前固定内核为 `0.2.0-rc.2`。
- Desktop 通过 `.yarn/patches/@deepseek-ai-dsh-client-ui-plugin-manager-file-ac51f33329.patch` 定制了「官方业务 / 官方工具 / 知识库」分类 tab，并声明 `plugins.tab` slot 承载「三方插件市场」。
- `dsh-market v1.82.0` 已具备 `plugins.tab` 客户端注册逻辑；宿主声明该 slot 后，市场可以成为「插件」页 tab。
- 官方 `dshmarket` 当前由 Desktop 作为唯一市场 provider 默认选择，另有严格的 provider 身份和单市场约束。
- 新插件必须与旧 `dshmarket` 互斥，避免两条 `dsh-market` 路由、设置 namespace 和 Loader row 冲突。
- 插件发布包必须只含普通文件，不包含目录 entry、符号链接、源码测试、`node_modules` 或本地凭据。

## 4. 实施阶段

### 阶段 A：Fork 与身份改造

- [x] GitHub fork 为 `petterobam/dsh-market-plus`，保留 `upstream` remote。
- [x] 包名、Loader row id、Client bundle id、市场 package identity 改为 `dsh-market-plus`。
- [x] 将插件 tab 标签改为「三方插件市场」；英文使用 `Third-party Market`。
- [x] 保留 `/dsh-market/*` 路由、`.dsh-market/` 状态目录和原厂数据源，降低迁移与回归风险。
- [x] 增加 fork 说明、许可和发布流程；上游同步方式见 `README.md` 的 fork 说明。

### 阶段 B：宿主 tab 适配

- [x] 在 Desktop 的 ui-plugin-manager 补丁中声明 `plugins.tab` list slot。
- [x] 在「官方业务 / 官方工具 / 知识库」旁增加「三方插件市场」tab。
- [x] 仅在 `dsh-market-plus` 注册后渲染其内容；插件缺失时保持宿主页面可用，不空白、不崩溃。
- [x] 默认隐藏 `dsh-market-plus` 的设置页入口和左侧入口，防止再次出现并排菜单；启动时收敛 `.dsh-market/state.json`。
- [x] 增加 patch 级测试或静态断言，防止后续上游同步丢失 slot。

### 阶段 C：构建与质量门禁

- [x] `npm run typecheck`、`npm run build` 通过；`npm test` 4347 passed / 3 skipped。`npm run check` 的上游 web e2e 依赖独立浏览器环境，另行执行。
- [x] 验证 client bundle 的 `window.__ModuleLoader__.load({ id: "dsh-market-plus" ... })`。
- [x] 生成发布 ZIP，校验根 `package.json`、版本、161 个普通文件、无目录 entry、无 symlink，SHA-256 为 `ef69286382925b20ad7c669bee43a99e3dbb50d159181668c00bcf54bbfba3e3`。
- [x] 在干净 Profile 中安装发布 ZIP 并执行 Host Loader smoke，Loader state=2。
- [x] 在真实 Desktop 页面验证 tab 位置和市场内容：2026-11-30 当前运行态显示「官方业务 / 官方工具 / 知识库 / 三方插件市场」，市场 v0.1.1 可打开。
- [ ] 验收 Photoshot 安装入口、安装/更新动作和关闭/重启后的持久化行为（待发布后进行）。

### 阶段 D：市场发布

- [x] 读取 `GET /api/me`，确认 `is_superuser: true`。
- [x] 查询确认无记录，创建 `market-plus` 草稿。
- [x] 上传 `0.1.0` stable release，平台为 `darwin`、`win32`、`linux`，最低 Desktop 版本为 `2.0.79`。
- [x] 发布后重新读取公开目录与 OSS 文件，版本、校验值、平台、通道和 URL 均一致。
- [x] 保存发布证据到执行记录，不记录任何凭据。

### 阶段 E：windchat-buddy 默认依赖与本地验收

- [x] Desktop 源码将唯一市场 provider 身份改为 `dsh-market-plus`。
- [ ] 清理真实 Profile 中残留的 `dshmarket` 目录和 pnpm lock importer，并验证迁移后的依赖树。
- [ ] 保证新 Profile 首次启动即装载 `dsh-market-plus`。
- [ ] 完成 `typecheck`、目标测试、Desktop build/package 与本地启动。
- [ ] 验收「插件」页四个 tab 的顺序和布局；「官方工具」独立于「官方业务」，「三方插件市场」位于「知识库」右侧。
- [ ] 验收原厂市场内容、搜索、已安装列表、设置、更新提示和无控制台致命错误。
- [ ] 记录安装前后的 Profile、版本和截图。

## 5. 验收标准

1. 左侧不再默认出现「插件市场」入口。
2. 「插件」页存在「官方业务」「官方工具」「知识库」「三方插件市场」四个 tab；「官方工具」独立分类，最后一项在知识库右侧。
3. 点击「三方插件市场」后显示原厂 `dsh-market` 面板，数据和安装能力保持可用。
4. App 启动不因 Host apply、Client bundle 或 slot 注册失败而崩溃。
5. 干净 Profile、首次启动、重启后均保持 tab 可见。
6. 已发布包可从 OSS 下载并通过 SHA-256 校验。
7. 旧插件被卸载或降级路径有文档和可恢复方式。
8. 所有变更可追溯到独立插件提交、Desktop 提交、发布记录和本地验收记录。

## 6. 风险与回滚

| 风险 | 处理 |
| --- | --- |
| `plugins.tab` 回移补丁与上游源码不一致 | 补丁只改编译产物并加静态断言；保留原始 patch 备份和上游 diff |
| 新旧市场同时加载导致路由冲突 | Desktop 只选择一个 provider；Profile 迁移时移除旧 `dshmarket` row 和依赖 |
| 市场 tab 为空或宿主白屏 | 插件缺失时显示安全空态；Client bundle 错误边界保持；先验证 slot 生命周期 |
| 状态目录沿用 `.dsh-market` 导致旧状态影响入口 | 首次迁移时清理入口可见性状态或强制新默认；保留用户收藏/安装数据 |
| 发布包安装失败 | 使用 Buddy pnpm 干净 Profile 门禁；失败则撤回版本指针并发布补丁版本 |
| 本地打包失败 | 保留插件本地 tar/tgz 和构建产物；Desktop 改动单独提交，可回退到官方 `dshmarket` |

## 7. 交付物

- 独立 `dsh-market-plus` 仓库及 release。
- Desktop 插件页 slot 补丁与默认依赖集成。
- 市场发布记录（版本、SHA-256、OSS URL、平台、通道）。
- 本地启动验收记录和截图。
- 本规划、执行记录、README/同步说明。

## 8. 追加调整：官方工具分类（2026-11-27）

- 三方插件市场从「官方业务」列表中移除，改为 `tool` 类型的内置官方工具。
- 插件页分类扩为：`官方业务`、`官方工具`、`知识库`、`三方插件市场`。
- `dsh-market-plus` 使用 `tool.dsh-market-plus` 的 Plugins item 身份，不再使用 `business.dsh-market-plus`。
- Desktop 对已安装的 `dsh-market-plus` 做无 `skillGroup` 识别，修复“已经安装却仍显示安装”的问题。
- Desktop 在每次启动时把 `.dsh-market/state.json` 的入口状态收敛为 `settingsSection: false`、`pluginsTab: true`、`sidebarEntry: false`。
- 插件源码同步声明 `dsh.wind.pluginType=tool` 和 `pluginLabel=三方插件市场`；该源码改动尚未重新打包发布，当前已发布 `0.1.1` 仍由 Desktop 的包名特判兼容。
- 官方工具不提供业务项目左侧 rail，也不展示业务启停开关。

## 9. 追加调整：第三方市场只管理社区插件

- `dsh-market-plus` 的已安装列表和更新检查排除有风 Buddy 自有插件。
- 排除依据：包声明 `dsh.wind` 元数据，或属于内置依赖 `dsh-plugin-im`、`dsh-plugin-cron`、`dsh-market-plus` 自身。
- 市场自身仍保留在底层 installed 数据中用于自识别；对外更新检查不把自身或其他官方插件列为第三方更新。

## 10. 追加调整：官方工具插件与 Photoshot（2026-11-30）

### 已完成

- `dsh-plugin-photoshot` 的产品类型改为官方工具：`dsh.wind.pluginType=tool`、`pluginLabel=Photoshot 图片编辑`，版本提升到 `0.1.1`。
- 官方工具插件与业务插件共用 Host / Client、bundle patch、ZIP、审批和发布流程，但不创建业务项目、不声明项目 rail、不占用 `conversation.view`。
- `aigc-wind-chat` 后端、管理端和插件广场支持 `business` / `tool` / `knowledge` 三类插件；工具插件只能由管理员创建或迁移，发布后其他类型切换仍冻结。
- `aigc-wind-chat` 的两个管理 Skill 已区分三类插件：`buddy-plugin-manager` 负责管理员全量操作，`buddy-my-plugin-manager` 负责当前用户的业务、工具和知识库插件操作。
- `dsh-plugin-huace-programming` 的 `buddy-my-plugin-manager` 与 `wind-buddy-plugin-development` Skill 已同步官方工具研发、打包和发布规则。
- 本地 `~/.agents/skills/buddy-plugin-manager` 与 `~/.agents/skills/wind-buddy-plugin-development` 已同步；本地没有独立的 `buddy-my-plugin-manager`，该职责由编程研发插件内置 Skill 承担。
- 当前真实 Desktop 运行态已验证：插件页出现四个分类；「官方工具」下存在「三方插件市场」，状态为「官方工具已启用」；市场页显示 `dsh-market-plus` v0.1.1。

### 已完成

- `aigc-wind-chat` 后端和前端已部署到生产；线上 `photoshot`、`market-plus` 已迁移为 `plugin_kind=tool`。
- 已通过插件市场发布 `dsh-plugin-photoshot@0.1.1` 和 `dsh-market-plus@0.1.2`，并重新读取管理端与公开目录核对版本、校验值和 OSS URL。
- 生产插件广场已验证显示「官方业务 12 / 官方工具 2 / 知识库 4」；「官方工具」内为 `dsh-market-plus@0.1.2` 与 `Photoshot 图片编辑@0.1.1`。
- `windchat-buddy` 的内置依赖已切换到 `dsh-market-plus@0.1.2`；插件分类 tab 宽度由 `320px` 扩到 `720px`。

### 剩余

- `dsh-plugin-huace-programming@0.7.2` 的官方工具 Skill 说明尚未发布到插件市场。
- 真实 Profile 仍可进一步清理旧 `dshmarket` 目录和 pnpm lock importer，并执行本地 `bash dev.sh --install` 验收新的 `720px` tab 布局。

### 验证证据

- Desktop 目标测试：`91 passed`（profile、plugin updates、官方工具分类、dsh-market-plus 兼容）。
- `dsh-plugin-photoshot`：`7 passed`，bundle wiring、Client Loader、clean-profile Loader state=2 通过。
- `dsh-plugin-huace-programming`：`29 passed`，bundle wiring 和 Client Loader 通过。
- `aigc-wind-chat`：后端 `28 passed`，前端 `170 passed`。
- 五个仓库 `git diff --check` 通过。
