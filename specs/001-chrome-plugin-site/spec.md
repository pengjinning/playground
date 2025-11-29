**Feature Specification: Chrome Plugin Marketing Site**

**Feature Branch**: `001-chrome-plugin-site`  
**Created**: 2025-11-29  
**Status**: Draft  
**Input**: User description: "帮我为为../copydash项目中的chrome插件项目生成相关网站，用于宣传销售此款插件，请首先读取项目内容，然后生成准确项目介绍，可以使用react 最后打包成html静态页面，用于放在nginx目录中访问"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Immediate Value Pitch (Priority: P1)

Product managers or founders learn about the Copydash/Admin Clone Chrome 扩展 and land on the page to confirm what it does and why it matters within a few seconds.

**Why this priority**: If the visitor cannot understand that the extension can 分析管理后台并导出 React + Ant Design 代码, they will bounce before scrolling.

**Independent Test**: Show the hero + first fold to a target visitor unfamiliar with Copydash and confirm they can summarize the product and locate the primary CTA without scrolling further.

**Acceptance Scenarios**:

1. **Given** a new visitor reaches the hero section, **When** the content loads, **Then** they see the promise "分析管理后台 -> 导出 React + Ant Design + Vite 项目" plus a prominent CTA (e.g., “立即体验” or “获取插件”).
2. **Given** the visitor clicks the CTA, **When** the action is processed, **Then** they are guided into the defined conversion flow (lead form, purchase, or store link) with zero dead ends.

---

### User Story 2 - Proof of Capabilities (Priority: P2)

Technical leads need to confirm that the extension truly covers 单页面分析、菜单识别、自动遍历、代码生成、项目导出与会话管理 before recommending a purchase.

**Why this priority**: These are the differentiators versus screen recorders or generic scraping tools, so highlighting them precisely drives trust.

**Independent Test**: Provide the features segment alone and verify that evaluators can match each Copydash capability to a stated benefit and supporting evidence (metrics, screenshots, or narrated demo).

**Acceptance Scenarios**:

1. **Given** a visitor scrolls to the feature grid, **When** they review each card, **Then** they can map cards to README-listed traits (DOM 分析, 菜单树识别, 自动遍历, React+Antd 代码生成, ZIP 项目导出, 会话管理).
2. **Given** a visitor watches/plays the interactive demo asset, **When** the media ends, **Then** they understand the Analyze -> Traverse -> Export workflow with explicit steps and timing expectations.

---

### User Story 3 - Purchase or Trial Intake (Priority: P3)

Operations or procurement stakeholders must know 如何付费或申请试用 and should be able to submit their contact + 使用场景 for follow-up without confusion.

**Why this priority**: Without a conversion surface tailored to buyers, the site cannot fulfil “宣传销售”目标.

**Independent Test**: Give participants only the conversion section and confirm they can (a) choose a plan/CTA, (b) submit required info, and (c) receive acknowledgement without viewing other sections.

**Acceptance Scenarios**:

1. **Given** a visitor opens the pricing/CTA section, **When** they review plan cards, **Then** they see benefits oriented around 席位数量、自动遍历时长、支持渠道 so they can self-select.
2. **Given** they submit the lead/purchase form, **When** required fields (姓名、邮箱、公司、目标后台框架、预计页面数) are valid, **Then** the system shows a confirmation message and stores the lead for follow-up.

---

### User Story 4 - Resources & Trust Signals (Priority: P4)

Security reviewers or engineers look for docs、FAQ、示例项目下载、GitHub 链接以验证合规性与可维护性.

**Why this priority**: Providing supporting material reduces procurement cycles and showcases seriousness for enterprise buyers.

**Independent Test**: Hide all but the resources module and confirm evaluators can access at least one case study, FAQ, and outbound documentation link.

**Acceptance Scenarios**:

1. **Given** a visitor opens the resources panel, **When** they click “查看 GitHub / README”, **Then** they reach the public repo without leaving a blank tab.
2. **Given** they expand the FAQ, **When** they read answers about 浏览器权限、数据留存、导出项目使用方式, **Then** they can cite the relevant guarantee without contacting support.

### Edge Cases

- Hero media 或交互式 Demo 资源缺失时，站点必须降级为高分辨率静态截图并提供说明。
- 如果 Chrome Web Store 链接尚未发布，CTA 需要回退到收集邮箱的表单，同时声明预计上线时间。
- 表单提交 API 或邮件服务不可用时，应提供备用邮箱/二维码，并提示稍后自动重试。
- 移动端或超宽屏访问下内容需保持可读，尤其是表格型价格与特性对比模块。

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Provide a hero section（标题、副标题、CTA 按钮、关键视觉）明确传达 “分析管理后台 -> 自动生成 React + Ant Design + Vite 项目代码” 的核心价值，并突出 Chrome 扩展属性。
- **FR-002**: Surface 至少六个特性卡片，逐一对应 README 中的功能：单页面 DOM 分析、菜单结构识别、自动遍历、React + Antd 代码生成、ZIP 项目导出、会话管理；每个卡片包含一句收益、技术标签及可选图标。
- **FR-003**: 展示“工作流/使用步骤”时间线（分析页面 -> 分析菜单 -> 自动遍历 -> 导出项目 -> 下载/运行），并为每步附上预期耗时或自动化程度说明。
- **FR-004**: 提供演示资源（短视频、动图或可切换的截图轮播）展示扩展 Popup、菜单树可视化、ZIP 导出界面，并允许用户暂停/切换场景。
- **FR-005**: 呈现技术规格区块，列出 Manifest V3、React 18 + TypeScript、Ant Design 5、Dexie.js、JSZip 等关键技术，以表格形式回答“兼容哪些后台框架/输出栈”。
- **FR-006**: 添加适配目标用户（产品、前端、运维）的使用场景或案例，引述典型痛点（手写 CRUD、重复搭建）和 Copydash 的节省指标（如“单页面生成 < 1 min”）。
- **FR-007**: 提供明确的主 CTA 流程，包括主要按钮、副按钮及引导文案；主 CTA 需直接触发 ZIP 包下载，并在同一模块显示“下载后如何安装到 Chrome”的步骤（解压 → 打开 chrome://extensions → 打开开发者模式 → 加载已解压的扩展 → 选择 dist/ 目录），确保用户从任一 CTA 都能进入下一步转化并完成安装。
- **FR-008**: 构建线索表单（嵌入式或弹窗）收集姓名、邮箱、公司、角色、目标后台技术栈、预计页面数量、期望导出格式；包含实时校验、隐私声明以及提交后的感谢提示。
- **FR-009**: 提供价格/方案展示（例如个人试用、团队、企业版）并列出差异化权益（自动遍历时长、支持渠道、定制训练），支持标注“联系我们获取报价”场景。
- **FR-010**: 提供资源与信任板块：FAQ、GitHub/README 链接、示例导出项目下载（静态 zip）、以及联系渠道（邮箱、微信群、飞书社群）。
- **FR-011**: 确保所有内容在桌面与移动端均可访问，导航支持锚点跳转并包含滚动侦测高亮。
- **FR-012**: 交付物需通过 React 构建为可部署在 Nginx 的纯静态文件（含 `index.html`, `assets/`, 预渲染 meta 标签），并附部署说明与缓存策略建议。

### Key Entities *(include if feature involves data)*

- **FeatureHighlight**: 描述单个特性（标题、副描述、代表图/图标、关联 README 功能、可选性能指标）。
- **WorkflowStep**: 表示 Copydash 使用路径中的一步，包含顺序号、动作名称、自动化说明、可附操作截图。
- **LeadSubmission**: 通过站点收集的意向信息（姓名、邮箱、公司、角色、后台框架、页面量、备注、提交时间、表单来源 CTA）。
- **ResourceAsset**: 下载或外链资源（类型：案例、FAQ、README、示例 ZIP；链接位置；需要显示的免责声明）。

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 在可用性测试中，90% 的目标访客可在 5 秒内准确复述“Copydash 能自动分析管理后台并导出 React + Ant Design 代码”。
- **SC-002**: 来自目标流量的访客中，≥5% 完成主 CTA（点击下载/登记或成功提交表单），且 100% 获得确认反馈。
- **SC-003**: 80% 的访客在浏览完特性区后可说出至少 3 个差异化能力（DOM 分析、菜单遍历、ZIP 导出 等）。
- **SC-004**: 首屏可交互时间 ≤2.5 秒（4G 移动网络 + 国内 CDN 场景），并在 Lighthouse SEO 指标上得分 ≥ 90。

## Assumptions & Dependencies

- 站点主要语言为简体中文，关键术语可附英文注解；若需完整双语支持将另立范围。
- Copy 内容基于 `../copydash` 仓库 README 与 package.json，目前功能点视为准确；若功能迭代，市场团队需提供更新脚本。
- 团队将使用 React + Vite 开发并产出静态 `dist/`，部署由 Nginx 或其他静态服务器负责。
- 需要提供高质量截图/视频素材及至少 1 个示例导出项目 zip；若素材缺失，将通过占位符与说明文本交付。
- 线索表单提交可暂时写入静态后端（如表单服务或邮件转发）；具体集成方式由后续 `/speckit.plan` 阶段确定。
