export type Locale = 'en' | 'zh-CN' | 'zh-TW'

export const defaultLocale: Locale = 'en'

export const localeOptions: { value: Locale; label: string }[] = [
	{ value: 'en', label: 'English' },
	{ value: 'zh-CN', label: '简体中文' },
	{ value: 'zh-TW', label: '繁體中文' },
]

export const downloadUrl = '/downloads/admin-clone-extension.zip'
const githubUrl = 'https://github.com/ningjinpeng/admin-clone'

type NavLink = { href: string; label: string }
type Stat = { label: string; value: string; description: string }
type FeatureHighlight = { title: string; subtitle: string; metric: string; tag: string }
type WorkflowStep = { title: string; description: string; duration: string; automation: string }
type DemoShot = { title: string; caption: string }
type UseCase = { title: string; pain: string; gain: string }
type PricingPlan = {
	name: string
	price: string
	badge: string
	includes: string[]
	cta: string
	highlight: boolean
}
type ResourceLink = { title: string; description: string; action: string; href: string }
type FaqItem = { question: string; answer: string }
type ContactItem = { label: string; value: string }
type FieldCopy = { label: string; placeholder: string }

type LeadFormCopy = {
	sectionLabel: string
	heading: string
	description: string
	fields: {
		name: FieldCopy
		email: FieldCopy
		company: FieldCopy
		role: FieldCopy
		stack: FieldCopy
		pages: FieldCopy
		message: FieldCopy
	}
	roles: string[]
	stacks: string[]
	pageRanges: string[]
	submit: string
	submitting: string
	errorMissing: string
	privacy: string
	success: string
}

type ThemeToggleCopy = {
	label: string
	light: string
	dark: string
}

export type SiteContent = {
	navLinks: NavLink[]
	hero: {
		badge: string
		title: string
		highlight: string
		lead: string
		primaryCta: string
		secondaryCta: string
		stats: Stat[]
	}
	install: {
		sectionLabel: string
		heading: string
		description: string
		steps: string[]
		latestTag: string
		cardTitle: string
		cardDescription: string
		note: string
		primaryCta: string
	}
	featureSection: {
		label: string
		heading: string
		description: string
	}
	features: FeatureHighlight[]
	workflowSection: {
		label: string
		heading: string
		description: string
	}
	workflowSteps: WorkflowStep[]
	demoSection: {
		label: string
		heading: string
		description: string
	}
	demoShots: DemoShot[]
	useCaseSection: {
		label: string
		heading: string
	}
	useCases: UseCase[]
	techSection: {
		label: string
		heading: string
		description: string
		extension: string[]
		runtime: string[]
		compatibility: {
			sources: string[]
			output: string[]
		}
	}
	pricingSection: {
		label: string
		heading: string
	}
	pricingPlans: PricingPlan[]
	leadForm: LeadFormCopy
	contact: {
		heading: string
		body: string
		items: ContactItem[]
	}
	resourcesSection: {
		label: string
		heading: string
	}
	resources: ResourceLink[]
	faqSection: {
		label: string
		heading: string
	}
	faq: FaqItem[]
	finalCta: {
		label: string
		heading: string
		primary: string
		secondary: string
	}
	themeToggle: ThemeToggleCopy
	languageLabel: string
	footer: string
}

export const contentByLocale: Record<Locale, SiteContent> = {
	en: {
		navLinks: [
			{ href: '#features', label: 'Features' },
			{ href: '#workflow', label: 'Workflow' },
			{ href: '#pricing', label: 'Pricing' },
			{ href: '#resources', label: 'Resources & FAQ' },
			{ href: '#contact', label: 'Contact' },
		],
		hero: {
			badge: '解析任意管理后台 → 导出 React + Ant Design + Vite',
			title: 'Clone any admin dashboard in minutes',
			highlight: 'and ship a runnable React + Antd project',
			lead:
				'Admin Clone Chrome extension identifies DOM, menus, and interactions, then exports a complete Vite + Ant Design project ready for your team.',
			primaryCta: 'Download ZIP',
			secondaryCta: 'View README',
			stats: [
				{
					label: 'Single page generation time',
					value: '< 60s',
					description: 'DOM analysis + scaffolding fully automated',
				},
				{
					label: 'Supported UI frameworks',
					value: 'AntD / Element / Arco',
					description: 'Component heuristics tuned for enterprise systems',
				},
				{
					label: 'Export stack',
					value: 'React + Ant Design + Vite',
					description: 'TypeScript ready, ESLint + Prettier configured',
				},
			],
		},
		install: {
			sectionLabel: 'Local Installation',
			heading: 'Not on the Chrome Web Store yet? Just download the ZIP',
			description:
				'We refresh the package after every release. Follow the steps below to load it in Chrome:',
			steps: [
				'Download the latest Admin Clone ZIP.',
				'Unzip it anywhere, e.g. ~/Downloads/admin-clone-extension.',
				"Open chrome://extensions and enable 'Developer Mode'.",
				"Click 'Load unpacked' and choose the dist/ folder.",
				'Open your admin dashboard and click the extension icon to start analyzing.',
			],
			latestTag: 'Latest build • 2025-11-29',
			cardTitle: 'Admin Clone v0.1.0',
			cardDescription: 'Includes dist/, config notes, and the quickstart guide.',
			note: 'Tip: replace this ZIP with the dist you build from the plugin repo to keep downloads fresh.',
			primaryCta: 'Download ZIP',
		},
		featureSection: {
			label: 'Feature Highlights',
			heading: 'Everything listed in the README, packaged in one popup',
			description:
				'AI DOM parsing, menu traversal, code generation, project export, and session history live inside the Admin Clone extension UI.',
		},
		features: [
			{
				title: 'Single-page DOM analysis',
				subtitle: 'Detects tables, forms, buttons, charts, and semantic groups.',
				metric: 'Avg. 45s per page',
				tag: 'AI DOM Parser',
			},
			{
				title: 'Menu tree detection',
				subtitle: 'Scans sidebars + top nav, including collapsed submenus.',
				metric: 'Hidden menus included',
				tag: 'Menu Crawler',
			},
			{
				title: 'Autopilot traversal',
				subtitle: 'Clicks through menus, records UI + interaction context.',
				metric: 'Pause / resume anytime',
				tag: 'Autopilot',
			},
			{
				title: 'React + Antd codegen',
				subtitle: 'Outputs typed components with proper state wiring.',
				metric: 'TypeScript ready',
				tag: 'Codegen',
			},
			{
				title: 'Vite project export',
				subtitle: 'Packages everything as a runnable Vite workspace.',
				metric: 'ZIP download',
				tag: 'Vite Bundle',
			},
			{
				title: 'Session & history',
				subtitle: 'Replay analyses, diff exports, and restore context.',
				metric: 'Dexie.js storage',
				tag: 'History Safe',
			},
		],
		workflowSection: {
			label: 'Workflow',
			heading: 'Analyze → Traverse → Export → Run locally',
			description:
				'Each step has deterministic outputs so you can present live or async: capture DOM, build menu tree, autopilot traversal, and generate the project.',
		},
		workflowSteps: [
			{
				title: 'Analyze current page',
				description:
					'Click “Analyze current page” on any admin screen to capture nodes and inferred data schemas.',
				duration: '30-60s',
				automation: 'Single click',
			},
			{
				title: 'Detect navigation',
				description:
					'Sidebar/top nav is parsed into a path tree so you never miss a hidden menu.',
				duration: '~15s',
				automation: 'Fully automated',
			},
			{
				title: 'Autopilot traversal',
				description: 'Traverse every menu entry, capture DOM + screenshots, pause or resume.',
				duration: 'Depends on page count',
				automation: 'Hands-free',
			},
			{
				title: 'Export project',
				description:
					'Name your export and Admin Clone zips a full React + Antd + Vite project.',
				duration: '~20s',
				automation: 'Fully automated',
			},
			{
				title: 'Run locally',
				description: 'Unzip, npm install, npm run dev, start wiring APIs or theming.',
				duration: 'Developer defined',
				automation: 'Manual start',
			},
		],
		demoSection: {
			label: 'Demo',
			heading: 'Three screenshots that tell the story',
			description:
				'Replace the placeholder artwork with your own captures: popup console, menu visualization, and export dialog.',
		},
		demoShots: [
			{
				title: 'Popup control panel',
				caption: 'Switch between analysis/traversal, monitor tasks live.',
			},
			{
				title: 'Menu tree preview',
				caption: 'Highlights pending nodes vs. completed pages.',
			},
			{
				title: 'ZIP export dialog',
				caption: 'Name the project and trigger codegen instantly.',
			},
		],
		useCaseSection: {
			label: 'Use Cases',
			heading: 'Value for product, frontend, and delivery teams',
		},
		useCases: [
			{
				title: 'Product / Ops',
				pain: 'Need to validate ideas by cloning competitor dashboards fast.',
				gain: 'Ship demo-ready builds without waiting for frontend resources.',
			},
			{
				title: 'Frontend teams',
				pain: 'Hand-coding CRUD + forms is repetitive while deadlines stay tight.',
				gain: 'Start from clean React + Antd code and plug in data sources.',
			},
			{
				title: 'Delivery / SI',
				pain: 'Clients expect clones of existing admin suites with minor tweaks.',
				gain: 'Auto-export scaffolds and focus on business-specific logic.',
			},
		],
		techSection: {
			label: 'Tech Overview',
			heading: 'Chrome extension + runtime stack + export compatibility',
			description:
				'Designed for enterprise admins: modern Chrome APIs, predictable storage, and clean code output.',
			extension: ['Chrome Manifest V3', 'React 19 + TypeScript 5', '@crxjs/vite-plugin'],
			runtime: ['Dexie.js (IndexedDB)', 'JSZip export pipeline', 'Handlebars templating'],
			compatibility: {
				sources: ['Ant Design (React)', 'Element Plus (Vue)', 'Arco Design'],
				output: ['React 19', 'Ant Design 5', 'Vite project structure'],
			},
		},
		pricingSection: {
			label: 'Pricing',
			heading: 'Choose a plan or start with the ZIP',
		},
		pricingPlans: [
			{
				name: 'Solo Creator',
				price: '¥199 / month',
				badge: 'Indie friendly',
				includes: ['1 seat', '30 pages per day', 'ZIP export', 'Email support (48h)'],
				cta: 'Download ZIP',
				highlight: false,
			},
			{
				name: 'Team',
				price: '¥699 / month',
				badge: 'Most popular',
				includes: ['3 seats', 'Unlimited traversal', 'Shared history', 'Priority support (8h)'],
				cta: 'Book demo',
				highlight: true,
			},
			{
				name: 'Enterprise',
				price: 'Custom',
				badge: 'Private deployment',
				includes: ['Intranet support', 'API & hooks', 'Delivery architect', 'Feishu / WeChat group'],
				cta: 'Contact us',
				highlight: false,
			},
		],
		leadForm: {
			sectionLabel: 'Enterprise Requests',
			heading: 'Need private deployment or higher limits?',
			description: 'Send us your requirements and we will reply within 24 hours.',
			fields: {
				name: { label: 'Name*', placeholder: 'Jane Chen' },
				email: { label: 'Email*', placeholder: 'you@company.com' },
				company: { label: 'Company', placeholder: 'ACME Corp.' },
				role: { label: 'Role', placeholder: 'Product Lead' },
				stack: { label: 'Target framework', placeholder: 'Ant Design' },
				pages: { label: 'Estimated pages', placeholder: '30-50 pages' },
				message: { label: 'Use case / notes', placeholder: 'Tell us about your scenario' },
			},
			roles: ['Product Manager', 'Frontend Lead', 'Delivery / Implementation', 'Other'],
			stacks: ['Ant Design', 'Element Plus', 'Arco Design', 'Other'],
			pageRanges: ['< 30 pages', '30-50 pages', '50-100 pages', '100+ pages'],
			submit: 'Submit request',
			submitting: 'Submitting…',
			errorMissing: 'Please enter your name and email.',
			privacy: 'By submitting you agree we can contact you about Admin Clone.',
			success: 'Thanks! We will get back to you shortly.',
		},
		contact: {
			heading: 'Or contact us directly',
			body: 'Need a live walkthrough? Add us on the following channels and we will set up a call.',
			items: [
				{ label: 'Email', value: 'hi@admin-clone.dev' },
				{ label: 'WeChat', value: 'Admin Clone 小助手' },
				{ label: 'Feishu group', value: 'Admin Clone Builders' },
			],
		},
		resourcesSection: {
			label: 'Resources',
			heading: 'Download, read, and validate quickly',
		},
		resources: [
			{
				title: 'GitHub / README',
				description: 'View source, changelog, and contribution guide.',
				action: 'Open repo',
				href: githubUrl,
			},
			{
				title: 'Sample export project',
				description: 'Download a React + Ant Design + Vite example build.',
				action: 'Download sample ZIP',
				href: downloadUrl,
			},
			{
				title: 'FAQ / Security',
				description: 'Review permissions, data storage, and browser support.',
				action: 'Read FAQ',
				href: '#faq',
			},
		],
		faqSection: {
			label: 'FAQ',
			heading: 'Answers to the top questions',
		},
		faq: [
			{
				question: 'Is the ZIP always up to date?',
				answer:
					'Yes. We rebuild and upload after every release, and the badge above shows the latest timestamp.',
			},
			{
				question: 'Does the extension upload sensitive data?',
				answer:
					'No. All analysis and generation run locally in your browser. Sessions live in IndexedDB and can be purged anytime.',
			},
			{
				question: 'Which UI frameworks are optimized?',
				answer:
					'Ant Design, Element Plus, and Arco Design have first-class selectors. Others fall back to generic heuristics.',
			},
			{
				question: 'How do I get updates?',
				answer:
					'Watch the GitHub Releases page or drop your email in the form and we will push notifications.',
			},
		],
		finalCta: {
			label: 'Ready?',
			heading: 'Start cloning your next admin dashboard',
			primary: 'Download latest ZIP',
			secondary: 'Book a demo / enterprise plan',
		},
		themeToggle: {
			label: 'Theme',
			light: 'Light Mode',
			dark: 'Dark Mode',
		},
		languageLabel: 'Language',
		footer: '© 2025 Admin Clone · Chrome Extension',
	},
	'zh-CN': {
		navLinks: [
			{ href: '#features', label: '功能亮点' },
			{ href: '#workflow', label: '工作流' },
			{ href: '#pricing', label: '套餐' },
			{ href: '#resources', label: '资料与 FAQ' },
			{ href: '#contact', label: '联系' },
		],
		hero: {
			badge: '解析任意管理后台 → 导出 React + Ant Design + Vite',
			title: '几分钟复制任意管理后台',
			highlight: '并导出可运行的 React + Antd 项目',
			lead:
				'Admin Clone Chrome 扩展会自动识别 DOM、菜单与交互路径，导出完整的 Vite + Ant Design 代码仓库。',
			primaryCta: '下载 ZIP',
			secondaryCta: '查看 README',
			stats: [
				{
					label: '单页面生成时间',
					value: '< 60 秒',
					description: 'DOM 分析 + 代码骨架自动完成',
				},
				{
					label: '支持的 UI 框架',
					value: 'AntD / Element / Arco',
					description: '针对企业级组件做特征适配',
				},
				{
					label: '导出技术栈',
					value: 'React + Ant Design + Vite',
					description: '内置 TypeScript、ESLint、Prettier',
				},
			],
		},
		install: {
			sectionLabel: '本地安装',
			heading: '暂未上架 Chrome 商店？直接下载 ZIP',
			description: '我们在每次发布后都会更新下载包，按以下步骤手动加载：',
			steps: [
				'下载最新 Admin Clone ZIP 包。',
				'解压到任意目录，例如 ~/Downloads/admin-clone-extension。',
				'打开 chrome://extensions，并打开“开发者模式”。',
				'点击“加载已解压的扩展程序”，选择 dist/ 目录。',
				'回到目标管理后台页面，点击扩展图标开始分析。',
			],
			latestTag: '最新构建 • 2025-11-29',
			cardTitle: 'Admin Clone v0.1.0',
			cardDescription: '包含 dist/、配置说明与快速上手指南。',
			note: '提示：可用自己构建的 dist 替换此 ZIP，保持下载始终最新。',
			primaryCta: '下载 ZIP',
		},
		featureSection: {
			label: '功能亮点',
			heading: 'README 里的所有能力，都浓缩在一个弹窗',
			description: 'AI DOM 解析、菜单遍历、代码生成、项目导出、会话管理全部封装在 Admin Clone 扩展中。',
		},
		features: [
			{
				title: '单页面 DOM 分析',
				subtitle: '识别表格、表单、按钮、图表等核心组件与语义块。',
				metric: '平均 45 秒/页',
				tag: 'AI DOM Parser',
			},
			{
				title: '菜单树识别',
				subtitle: '自动扫描侧边栏/顶部导航，包含折叠的二级菜单。',
				metric: '隐藏入口也捕获',
				tag: 'Menu Crawler',
			},
			{
				title: '自动遍历',
				subtitle: '批量点击菜单并记录 UI 与交互路径，可暂停/恢复。',
				metric: '随时暂停',
				tag: 'Autopilot',
			},
			{
				title: 'React + Antd 代码生成',
				subtitle: '输出带状态管理与类型定义的组件。',
				metric: 'TypeScript Ready',
				tag: 'Codegen',
			},
			{
				title: 'Vite 项目导出',
				subtitle: '打包为可运行的 Vite 工程。',
				metric: 'ZIP 一键下载',
				tag: 'Vite Bundle',
			},
			{
				title: '会话管理',
				subtitle: '保留分析历史，支持差异对比与恢复。',
				metric: 'Dexie.js 存储',
				tag: 'History Safe',
			},
		],
		workflowSection: {
			label: '工作流',
			heading: '分析 → 遍历 → 导出 → 本地运行',
			description: '每一步都可单独展示或全流程演示：捕获 DOM、构建菜单树、自动遍历并生成项目。',
		},
		workflowSteps: [
			{
				title: '分析当前页面',
				description: '在任意后台页面点击“分析当前页面”，捕获节点并推断字段结构。',
				duration: '30-60 秒',
				automation: '一键完成',
			},
			{
				title: '识别导航',
				description: '自动解析侧边栏/顶部导航，形成完整路径树。',
				duration: '约 15 秒',
				automation: '全自动',
			},
			{
				title: '自动遍历',
				description: '根据菜单逐页分析，可随时暂停或恢复。',
				duration: '取决于页面数量',
				automation: '无人值守',
			},
			{
				title: '导出项目',
				description: '输入项目名，即刻生成 React + Antd + Vite ZIP。',
				duration: '约 20 秒',
				automation: '全自动',
			},
			{
				title: '本地运行',
				description: '解压、npm install、npm run dev，直接接入数据。',
				duration: '自行决定',
				automation: '手动',
			},
		],
		demoSection: {
			label: '演示',
			heading: '三张截图讲清产品价值',
			description: '替换占位图即可展示 Popup 控制台、菜单可视化、导出面板。',
		},
		demoShots: [
			{ title: 'Popup 控制面板', caption: '切换模式并实时查看任务进度。' },
			{ title: '菜单树可视化', caption: '标记待处理与已完成页面。' },
			{ title: '导出 ZIP 面板', caption: '输入项目名即刻触发代码生成。' },
		],
		useCaseSection: {
			label: '使用场景',
			heading: '产品、前端、交付团队都能复用',
		},
		useCases: [
			{
				title: '产品/运营',
				pain: '需要快速复制竞品或兄弟 BU 的后台验证方案。',
				gain: '几分钟拿到 Demo，减少对前端资源的依赖。',
			},
			{
				title: '前端团队',
				pain: 'CRUD 与表单页重复且耗时，需求又很急。',
				gain: '直接获得干净的 React + Antd 代码，接入数据即可。',
			},
			{
				title: '交付/实施',
				pain: '客户希望复制现有后台再改字段，工期极短。',
				gain: '自动导出脚手架，把时间放在业务差异化。',
			},
		],
		techSection: {
			label: '技术概览',
			heading: '扩展架构 + 运行时 + 导出兼容性',
			description: '围绕企业后台场景设计：现代 Chrome API、本地存储、安全可控的代码输出。',
			extension: ['Chrome Manifest V3', 'React 19 + TypeScript 5', '@crxjs/vite-plugin'],
			runtime: ['Dexie.js (IndexedDB)', 'JSZip 导出链路', 'Handlebars 模板引擎'],
			compatibility: {
				sources: ['Ant Design (React)', 'Element Plus (Vue)', 'Arco Design'],
				output: ['React 19', 'Ant Design 5', 'Vite 项目结构'],
			},
		},
		pricingSection: {
			label: '套餐',
			heading: '先试用 ZIP，再升级到团队/企业版',
		},
		pricingPlans: [
			{
				name: 'Solo 创作者',
				price: '¥199 / 月',
				badge: '独立开发者',
				includes: ['单账号授权', '每日 30 页分析', 'ZIP 导出', '邮件支持 (48h)'],
				cta: '下载 ZIP',
				highlight: false,
			},
			{
				name: 'Team 团队',
				price: '¥699 / 月',
				badge: '推荐',
				includes: ['3 个席位', '无限遍历', '共享历史记录', '优先支持 (8h)'],
				cta: '预约演示',
				highlight: true,
			},
			{
				name: 'Enterprise 企业版',
				price: '定制报价',
				badge: '私有化部署',
				includes: ['内网适配', '二开接口', '交付顾问', '飞书/微信实时支持'],
				cta: '联系销售',
				highlight: false,
			},
		],
		leadForm: {
			sectionLabel: '企业需求提交',
			heading: '需要私有化部署或更高配额？',
			description: '留下需求，我们会在 24 小时内回复。',
			fields: {
				name: { label: '联系人*', placeholder: '张三' },
				email: { label: '邮箱*', placeholder: 'you@company.com' },
				company: { label: '公司', placeholder: '某某科技' },
				role: { label: '角色', placeholder: '产品负责人' },
				stack: { label: '目标框架', placeholder: 'Ant Design' },
				pages: { label: '预计页面数量', placeholder: '30-50 页' },
				message: { label: '使用场景/需求', placeholder: '简要描述项目背景' },
			},
			roles: ['产品经理', '前端负责人', '交付/实施', '其他'],
			stacks: ['Ant Design', 'Element Plus', 'Arco Design', '其他'],
			pageRanges: ['< 30 页', '30-50 页', '50-100 页', '100+ 页'],
			submit: '提交需求',
			submitting: '提交中…',
			errorMissing: '请填写联系人和邮箱。',
			privacy: '提交代表同意我们就 Admin Clone 与您联系。',
			success: '已收到，我们会尽快回复。',
		},
		contact: {
			heading: '或直接与我们沟通',
			body: '想要实时演示？添加以下渠道，我们会安排会议。',
			items: [
				{ label: '邮箱', value: 'hi@admin-clone.dev' },
				{ label: '微信客服', value: 'Admin Clone 小助手' },
				{ label: '飞书社群', value: 'Admin Clone Builders' },
			],
		},
		resourcesSection: {
			label: '资料',
			heading: '快速下载、阅读、验证',
		},
		resources: [
			{
				title: 'GitHub / README',
				description: '查看源码、更新日志与贡献指南。',
				action: '打开仓库',
				href: githubUrl,
			},
			{
				title: '示例导出项目',
				description: '下载 React + Ant Design + Vite 示例工程。',
				action: '下载示例 ZIP',
				href: downloadUrl,
			},
			{
				title: 'FAQ / 安全说明',
				description: '了解权限、数据存储与浏览器兼容策略。',
				action: '查看 FAQ',
				href: '#faq',
			},
		],
		faqSection: {
			label: 'FAQ',
			heading: '常见问题解答',
		},
		faq: [
			{
				question: 'ZIP 包是最新版本吗？',
				answer: '是的。每次发布我们都会重新打包上传，并在顶部展示更新时间。',
			},
			{
				question: '扩展会上传业务数据吗？',
				answer: '不会。所有分析与生成都在浏览器本地完成，历史记录存于 IndexedDB，可随时清空。',
			},
			{
				question: '支持哪些框架？',
				answer: 'Ant Design、Element Plus、Arco Design 有专门适配，其他框架使用通用规则降级处理。',
			},
			{
				question: '如何获取更新？',
				answer: '关注 GitHub Release，或在下方表单留下邮箱获取通知。',
			},
		],
		finalCta: {
			label: '准备好了吗？',
			heading: '立即克隆下一个管理后台',
			primary: '下载最新 ZIP',
			secondary: '预约演示 / 企业合作',
		},
		themeToggle: {
			label: '主题',
			light: '浅色模式',
			dark: '深色模式',
		},
		languageLabel: '语言',
		footer: '© 2025 Admin Clone · Chrome 扩展',
	},
	'zh-TW': {
		navLinks: [
			{ href: '#features', label: '功能亮點' },
			{ href: '#workflow', label: '工作流' },
			{ href: '#pricing', label: '方案' },
			{ href: '#resources', label: '資源與 FAQ' },
			{ href: '#contact', label: '聯繫' },
		],
		hero: {
			badge: '解析任意管理後台 → 匯出 React + Ant Design + Vite',
			title: '幾分鐘複製任何管理後台',
			highlight: '並輸出可執行的 React + Antd 專案',
			lead:
				'Admin Clone Chrome 擴充功能會自動辨識 DOM、選單與互動路徑，輸出完整的 Vite + Ant Design 原始碼。',
			primaryCta: '下載 ZIP',
			secondaryCta: '查看 README',
			stats: [
				{
					label: '單頁面生成時間',
					value: '< 60 秒',
					description: 'DOM 分析與骨架程式碼全自動完成',
				},
				{
					label: '支援的 UI 框架',
					value: 'AntD / Element / Arco',
					description: '針對企業級元件調整特徵與規則',
				},
				{
					label: '匯出技術棧',
					value: 'React + Ant Design + Vite',
					description: '內建 TypeScript、ESLint、Prettier',
				},
			],
		},
		install: {
			sectionLabel: '本地安裝',
			heading: '尚未上架 Chrome 商店？直接下載 ZIP',
			description: '每次釋出後我們都會更新下載包，依照以下步驟手動載入：',
			steps: [
				'下載最新 Admin Clone ZIP。',
				'解壓至任意資料夾，例如 ~/Downloads/admin-clone-extension。',
				'開啟 chrome://extensions，啟用「開發人員模式」。',
				'點擊「載入未封裝項目」，選擇 dist/ 資料夾。',
				'回到目標後台頁面，點擊擴充圖示即可開始分析。',
			],
			latestTag: '最新構建 • 2025-11-29',
			cardTitle: 'Admin Clone v0.1.0',
			cardDescription: '包含 dist/、設定說明與快速上手指南。',
			note: '提示：可用自行 build 的 dist 取代此 ZIP，確保永遠是最新版本。',
			primaryCta: '下載 ZIP',
		},
		featureSection: {
			label: '功能亮點',
			heading: 'README 所有能力，都集成在單一彈窗',
			description: 'AI DOM 解析、選單遍歷、程式碼產生、專案匯出與歷史管理，一次完成。',
		},
		features: [
			{
				title: '單頁 DOM 解析',
				subtitle: '辨識表格、表單、按鈕、圖表等語意區塊。',
				metric: '平均 45 秒/頁',
				tag: 'AI DOM Parser',
			},
			{
				title: '選單樹辨識',
				subtitle: '掃描側邊欄與頂部選單，包含折疊節點。',
				metric: '隱藏層級也能捕獲',
				tag: 'Menu Crawler',
			},
			{
				title: '自動遍歷',
				subtitle: '批次點擊選單並記錄 UI 與互動，可暫停/恢復。',
				metric: '隨時暫停',
				tag: 'Autopilot',
			},
			{
				title: 'React + Antd 程式碼',
				subtitle: '輸出含狀態管理與型別的元件。',
				metric: 'TypeScript Ready',
				tag: 'Codegen',
			},
			{
				title: 'Vite 專案匯出',
				subtitle: '打包為可執行的 Vite 專案。',
				metric: 'ZIP 立即下載',
				tag: 'Vite Bundle',
			},
			{
				title: '會話歷史',
				subtitle: '保留分析紀錄，可比對差異並復原。',
				metric: 'Dexie.js 儲存',
				tag: 'History Safe',
			},
		],
		workflowSection: {
			label: '工作流',
			heading: '分析 → 遍歷 → 匯出 → 本地啟動',
			description: '每個步驟都有清楚輸出，可 Demo 全流程或單步成果。',
		},
		workflowSteps: [
			{
				title: '分析當前頁面',
				description: '在任一後台頁面點擊「分析當前頁面」，取得節點與欄位。',
				duration: '30-60 秒',
				automation: '一鍵完成',
			},
			{
				title: '識別導航',
				description: '自動解析側邊/頂部選單，生成完整路徑樹。',
				duration: '約 15 秒',
				automation: '全自動',
			},
			{
				title: '自動遍歷',
				description: '依序點擊每個菜單，蒐集 DOM 與截圖，可暫停。',
				duration: '依頁數而定',
				automation: '全自動',
			},
			{
				title: '匯出專案',
				description: '輸入專案名稱，即刻產生 React + Antd + Vite ZIP。',
				duration: '約 20 秒',
				automation: '全自動',
			},
			{
				title: '本地執行',
				description: '解壓、npm install、npm run dev，開始接資料。',
				duration: '自定義',
				automation: '手動',
			},
		],
		demoSection: {
			label: '示意',
			heading: '三張截圖說清產品',
			description: '替換示例圖即可展示 Popup 控制台、菜單視覺化與匯出視窗。',
		},
		demoShots: [
			{ title: 'Popup 控制台', caption: '選擇模式並監看任務進度。' },
			{ title: '選單樹視圖', caption: '即時標示待處理與完成節點。' },
			{ title: 'ZIP 匯出視窗', caption: '輸入名稱後觸發程式碼產生。' },
		],
		useCaseSection: {
			label: '使用情境',
			heading: '產品、前端、交付團隊的利器',
		},
		useCases: [
			{
				title: '產品/營運',
				pain: '需要快速複製競品或兄弟 BU 後台驗證想法。',
				gain: '幾分鐘就有 Demo，降低對前端資源依賴。',
			},
			{
				title: '前端團隊',
				pain: 'CRUD 與表單頁高度重複且時程緊。',
				gain: '直接取得乾淨 React + Antd 程式碼，接資料即可。',
			},
			{
				title: '交付/系統整合',
				pain: '客戶想沿用既有後台再微調欄位，工期超短。',
				gain: '自動匯出腳手架，把時間放在差異化邏輯。',
			},
		],
		techSection: {
			label: '技術概覽',
			heading: '擴充架構 + 執行棧 + 匯出相容性',
			description: '針對企業後台打造：現代 Chrome API、本地資料、乾淨可維護的程式碼輸出。',
			extension: ['Chrome Manifest V3', 'React 19 + TypeScript 5', '@crxjs/vite-plugin'],
			runtime: ['Dexie.js (IndexedDB)', 'JSZip 匯出鏈路', 'Handlebars 樣板引擎'],
			compatibility: {
				sources: ['Ant Design (React)', 'Element Plus (Vue)', 'Arco Design'],
				output: ['React 19', 'Ant Design 5', 'Vite 專案結構'],
			},
		},
		pricingSection: {
			label: '方案',
			heading: '先用 ZIP 體驗，再升級團隊/企業版',
		},
		pricingPlans: [
			{
				name: 'Solo 創作者',
				price: '¥199 / 月',
				badge: '個人方案',
				includes: ['單帳號授權', '每日 30 頁分析', 'ZIP 匯出', 'Email 支援 (48h)'],
				cta: '下載 ZIP',
				highlight: false,
			},
			{
				name: 'Team 團隊',
				price: '¥699 / 月',
				badge: '熱門',
				includes: ['3 席位', '無限遍歷', '共享歷史紀錄', '優先支援 (8h)'],
				cta: '預約 Demo',
				highlight: true,
			},
			{
				name: 'Enterprise 企業',
				price: '客製報價',
				badge: '私有化',
				includes: ['內網支援', '二次開發接口', '交付顧問', '飛書/微信即時支援'],
				cta: '聯繫我們',
				highlight: false,
			},
		],
		leadForm: {
			sectionLabel: '企業需求提交',
			heading: '需要私有化或更高額度？',
			description: '留下需求，我們會在 24 小時內回覆。',
			fields: {
				name: { label: '聯絡人*', placeholder: '王小明' },
				email: { label: '信箱*', placeholder: 'you@company.com' },
				company: { label: '公司', placeholder: '某某科技' },
				role: { label: '角色', placeholder: '產品負責人' },
				stack: { label: '目標框架', placeholder: 'Ant Design' },
				pages: { label: '預估頁數', placeholder: '30-50 頁' },
				message: { label: '使用情境/需求', placeholder: '請描述專案背景' },
			},
			roles: ['產品經理', '前端主管', '交付/實施', '其他'],
			stacks: ['Ant Design', 'Element Plus', 'Arco Design', '其他'],
			pageRanges: ['< 30 頁', '30-50 頁', '50-100 頁', '100+ 頁'],
			submit: '提交需求',
			submitting: '提交中…',
			errorMissing: '請填寫聯絡人與信箱。',
			privacy: '送出表示同意我們就 Admin Clone 與您聯繫。',
			success: '已收到，我們會盡快回覆。',
		},
		contact: {
			heading: '也可以直接聯繫我們',
			body: '想看即時 Demo？透過以下渠道加我們好友。',
			items: [
				{ label: 'Email', value: 'hi@admin-clone.dev' },
				{ label: '微信客服', value: 'Admin Clone 小助手' },
				{ label: '飛書社群', value: 'Admin Clone Builders' },
			],
		},
		resourcesSection: {
			label: '資源',
			heading: '快速下載、閱讀、驗證',
		},
		resources: [
			{
				title: 'GitHub / README',
				description: '查看原始碼、更新紀錄與貢獻指南。',
				action: '開啟倉庫',
				href: githubUrl,
			},
			{
				title: '示例匯出專案',
				description: '下載 React + Ant Design + Vite 範例。',
				action: '下載示例 ZIP',
				href: downloadUrl,
			},
			{
				title: 'FAQ / 安全',
				description: '了解權限、資料保存與瀏覽器支援。',
				action: '閱讀 FAQ',
				href: '#faq',
			},
		],
		faqSection: {
			label: 'FAQ',
			heading: '常見問題',
		},
		faq: [
			{
				question: 'ZIP 是否為最新版本？',
				answer: '是，發佈後立即重新打包並在頁面顯示時間戳。',
			},
			{
				question: '擴充會上傳資料嗎？',
				answer: '不會。所有分析與產生皆在本地瀏覽器執行，資料儲存在 IndexedDB，可隨時清除。',
			},
			{
				question: '支援哪些框架？',
				answer: 'Ant Design、Element Plus、Arco Design 有優化，其餘使用通用規則。',
			},
			{
				question: '如何接收更新？',
				answer: '追蹤 GitHub Release 或留下 Email 取得通知。',
			},
		],
		finalCta: {
			label: '準備好了嗎？',
			heading: '立即複製下一個管理後台',
			primary: '下載最新 ZIP',
			secondary: '預約 Demo / 企業方案',
		},
		themeToggle: {
			label: '主題',
			light: '淺色模式',
			dark: '深色模式',
		},
		languageLabel: '語言',
		footer: '© 2025 Admin Clone · Chrome 擴充功能',
	},
}
import type { Locale } from './types'
