/**
 * i18n Locales - Multi-language support
 */

export type Language = 'zh-CN' | 'zh-TW' | 'en';

export interface Translations {
  // Common
  appName: string;
  version: string;
  loading: string;
  openSidePanel: string;
  openSidePanelHint: string;
  
  // Tabs
  tabAnalysis: string;
  tabPages: string;
  tabCode: string;
  tabSettings: string;
  
  // Analysis Panel
  statusReady: string;
  statusAnalyzingMenu: string;
  statusTraversing: string;
  statusPaused: string;
  statusCompleted: string;
  statusAnalyzedPages: string;
  
  btnStartAnalysis: string;
  btnPause: string;
  btnResume: string;
  btnStop: string;
  btnRestart: string;
  btnViewCode: string;
  btnExportProject: string;
  
  menuItems: string;
  topLevelMenus: string;
  totalItems: string;
  analyzedPages: string;
  
  waitExportMessage: string;
  
  // Pages Panel
  noMenuData: string;
  waitingTraversal: string;
  navigablePages: string;
  currentlyAnalyzing: string;
  nextToAnalyze: string;
  analyzedPagesList: string;
  waitingAnalysis: string;
  morePages: string;
  interactionLabelTab: string;
  interactionLabelButton: string;
  interactionLabelToggle: string;
  interactionLabelGeneric: string;
  
  // Code Preview
  noGeneratedCode: string;
  generatedCode: string;
  files: string;
  copyCode: string;
  downloadFile: string;
  codeCopied: string;
  copyFailed: string;
  downloaded: string;
  
  // Pages Panel additional
  noTitle: string;
  
  // Settings
  settingsTitle: string;
  techStackSettings: string;
  techStackDescription: string;
  selectTechStack: string;
  languageSettings: string;
  languageDescription: string;
  selectLanguage: string;
  autoInteractionHint: string;
  contactSectionTitle: string;
  contactEmailLabel: string;
  contactGitHubLabel: string;
  
  // Tech stacks
  techReactAntd: string;
  techVueElement: string;
  techVueAntdv: string;
  techPythonFlask: string;
  techPythonDjango: string;
  settingsDisclaimer: string;
  
  // Export
  exportTitle: string;
  exportProjectName: string;
  exportProjectNamePlaceholder: string;
  exportCancel: string;
  exportConfirm: string;
  exportSuccess: string;
  exportFailed: string;
  exporting: string;
}

export const locales: Record<Language, Translations> = {
  'zh-CN': {
    // Common
    appName: 'Admin Clone',
    version: '版本',
    loading: '加载中...',
    openSidePanel: '固定到侧栏',
    openSidePanelHint: '在浏览器右侧面板中打开，避免窗口自动关闭',
    
    // Tabs
    tabAnalysis: '分析',
    tabPages: '页面',
    tabCode: '代码',
    tabSettings: '设置',
    
    // Analysis Panel
    statusReady: '准备就绪',
    statusAnalyzingMenu: '正在分析菜单结构...',
    statusTraversing: '正在遍历页面...',
    statusPaused: '遍历已暂停',
    statusCompleted: '分析完成',
    statusAnalyzedPages: '已分析 {count} 个页面',
    
    btnStartAnalysis: '开始分析',
    btnPause: '暂停',
    btnResume: '继续',
    btnStop: '停止',
    btnRestart: '重新开始',
    btnViewCode: '查看生成代码',
    btnExportProject: '导出项目',
    
    menuItems: '菜单项',
    topLevelMenus: '个顶级菜单',
    totalItems: '共 {count} 项',
    analyzedPages: '已分析页面',
    
    waitExportMessage: '请等待分析完成后再导出项目',
    
    // Pages Panel
    noMenuData: '请先分析菜单结构并开始遍历',
    waitingTraversal: '菜单已分析，等待开始遍历',
    navigablePages: '共 {count} 个可遍历页面',
    currentlyAnalyzing: '当前正在分析',
    nextToAnalyze: '下一个将分析',
    analyzedPagesList: '已分析页面',
    waitingAnalysis: '等待分析',
    morePages: '还有 {count} 个页面等待分析...',
    interactionLabelTab: '标签',
    interactionLabelButton: '按钮',
    interactionLabelToggle: '切换',
    interactionLabelGeneric: '交互',
    
    // Code Preview
    noGeneratedCode: '暂无生成的代码',
    generatedCode: '生成的代码',
    files: '个文件',
    copyCode: '复制代码',
    downloadFile: '下载文件',
    codeCopied: '代码已复制到剪贴板',
    copyFailed: '复制失败，请手动复制',
    downloaded: '已下载',
    
    // Pages Panel additional
    noTitle: '无标题',
    
    // Settings
    settingsTitle: '设置',
    techStackSettings: '技术栈设置',
    techStackDescription: '选择导出代码使用的技术栈',
    selectTechStack: '请选择技术栈',
    languageSettings: '语言设置',
    languageDescription: '选择界面显示语言',
    selectLanguage: '请选择语言',
    autoInteractionHint: '系统会自动触发常见 Tabs/切换组件；如需点击特定按钮，请为目标元素添加 data-admin-clone-trigger / data-auto-trigger 属性。',
    contactSectionTitle: '联系作者',
    contactEmailLabel: '邮箱',
    contactGitHubLabel: 'GitHub',
    
    // Tech stacks
    techReactAntd: 'React + Ant Design',
    techVueElement: 'Vue 3 + Element Plus',
    techVueAntdv: 'Vue 3 + Ant Design Vue',
    techPythonFlask: 'Python + Flask',
    techPythonDjango: 'Python + Django',
    settingsDisclaimer: '当前插件仅用于生成前端页面样式，需要自行对接服务器 API、数据源等业务逻辑。',
    
    // Export
    exportTitle: '导出项目',
    exportProjectName: '项目名称',
    exportProjectNamePlaceholder: '请输入项目名称',
    exportCancel: '取消',
    exportConfirm: '导出',
    exportSuccess: '项目导出成功',
    exportFailed: '导出失败',
    exporting: '正在导出...',
  },
  
  'zh-TW': {
    // Common
    appName: 'Admin Clone',
    version: '版本',
    loading: '載入中...',
    openSidePanel: '固定到側欄',
    openSidePanelHint: '在瀏覽器右側面板中開啟，避免視窗自動關閉',
    
    // Tabs
    tabAnalysis: '分析',
    tabPages: '頁面',
    tabCode: '程式碼',
    tabSettings: '設定',
    
    // Analysis Panel
    statusReady: '準備就緒',
    statusAnalyzingMenu: '正在分析選單結構...',
    statusTraversing: '正在遍歷頁面...',
    statusPaused: '遍歷已暫停',
    statusCompleted: '分析完成',
    statusAnalyzedPages: '已分析 {count} 個頁面',
    
    btnStartAnalysis: '開始分析',
    btnPause: '暫停',
    btnResume: '繼續',
    btnStop: '停止',
    btnRestart: '重新開始',
    btnViewCode: '查看生成程式碼',
    btnExportProject: '匯出專案',
    
    menuItems: '選單項',
    topLevelMenus: '個頂級選單',
    totalItems: '共 {count} 項',
    analyzedPages: '已分析頁面',
    
    waitExportMessage: '請等待分析完成後再匯出專案',
    
    // Pages Panel
    noMenuData: '請先分析選單結構並開始遍歷',
    waitingTraversal: '選單已分析，等待開始遍歷',
    navigablePages: '共 {count} 個可遍歷頁面',
    currentlyAnalyzing: '當前正在分析',
    nextToAnalyze: '下一個將分析',
    analyzedPagesList: '已分析頁面',
    waitingAnalysis: '等待分析',
    morePages: '還有 {count} 個頁面等待分析...',
    interactionLabelTab: '標籤',
    interactionLabelButton: '按鈕',
    interactionLabelToggle: '切換',
    interactionLabelGeneric: '互動',
    
    // Code Preview
    noGeneratedCode: '暫無生成的程式碼',
    generatedCode: '生成的程式碼',
    files: '個檔案',
    copyCode: '複製程式碼',
    downloadFile: '下載檔案',
    codeCopied: '程式碼已複製到剪貼簿',
    copyFailed: '複製失敗，請手動複製',
    downloaded: '已下載',
    
    // Pages Panel additional
    noTitle: '無標題',
    
    // Settings
    settingsTitle: '設定',
    techStackSettings: '技術棧設定',
    techStackDescription: '選擇匯出程式碼使用的技術棧',
    selectTechStack: '請選擇技術棧',
    languageSettings: '語言設定',
    languageDescription: '選擇介面顯示語言',
    selectLanguage: '請選擇語言',
    autoInteractionHint: '系統會自動觸發常見 Tabs/切換組件；若需要點擊特定按鈕，請為元素添加 data-admin-clone-trigger / data-auto-trigger 屬性。',
    contactSectionTitle: '聯繫作者',
    contactEmailLabel: '電子郵件',
    contactGitHubLabel: 'GitHub',
    
    // Tech stacks
    techReactAntd: 'React + Ant Design',
    techVueElement: 'Vue 3 + Element Plus',
    techVueAntdv: 'Vue 3 + Ant Design Vue',
    techPythonFlask: 'Python + Flask',
    techPythonDjango: 'Python + Django',
    settingsDisclaimer: '目前外掛僅用於生成前端頁面樣式，伺服器 API 與資料源需自行串接。',
    
    // Export
    exportTitle: '匯出專案',
    exportProjectName: '專案名稱',
    exportProjectNamePlaceholder: '請輸入專案名稱',
    exportCancel: '取消',
    exportConfirm: '匯出',
    exportSuccess: '專案匯出成功',
    exportFailed: '匯出失敗',
    exporting: '正在匯出...',
  },
  
  'en': {
    // Common
    appName: 'Admin Clone',
    version: 'Version',
    loading: 'Loading...',
    openSidePanel: 'Pin to Side Panel',
    openSidePanelHint: 'Open in Chrome’s side panel so it stays visible while browsing',
    
    // Tabs
    tabAnalysis: 'Analysis',
    tabPages: 'Pages',
    tabCode: 'Code',
    tabSettings: 'Settings',
    
    // Analysis Panel
    statusReady: 'Ready',
    statusAnalyzingMenu: 'Analyzing menu structure...',
    statusTraversing: 'Traversing pages...',
    statusPaused: 'Paused',
    statusCompleted: 'Completed',
    statusAnalyzedPages: 'Analyzed {count} pages',
    
    btnStartAnalysis: 'Start Analysis',
    btnPause: 'Pause',
    btnResume: 'Resume',
    btnStop: 'Stop',
    btnRestart: 'Restart',
    btnViewCode: 'View Generated Code',
    btnExportProject: 'Export Project',
    
    menuItems: 'Menu items',
    topLevelMenus: 'top-level menus',
    totalItems: '{count} items total',
    analyzedPages: 'Analyzed pages',
    
    waitExportMessage: 'Please wait for analysis to complete before exporting',
    
    // Pages Panel
    noMenuData: 'Please analyze menu structure and start traversal first',
    waitingTraversal: 'Menu analyzed, waiting to start traversal',
    navigablePages: '{count} navigable pages',
    currentlyAnalyzing: 'Currently Analyzing',
    nextToAnalyze: 'Next to Analyze',
    analyzedPagesList: 'Analyzed Pages',
    waitingAnalysis: 'Waiting',
    morePages: '{count} more pages waiting...',
    interactionLabelTab: 'Tab',
    interactionLabelButton: 'Button',
    interactionLabelToggle: 'Toggle',
    interactionLabelGeneric: 'Interaction',
    
    // Code Preview
    noGeneratedCode: 'No generated code yet',
    generatedCode: 'Generated Code',
    files: 'files',
    copyCode: 'Copy Code',
    downloadFile: 'Download File',
    codeCopied: 'Code copied to clipboard',
    copyFailed: 'Copy failed, please copy manually',
    downloaded: 'Downloaded',
    
    // Pages Panel additional
    noTitle: 'No Title',
    
    // Settings
    settingsTitle: 'Settings',
    techStackSettings: 'Tech Stack',
    techStackDescription: 'Select the technology stack for exported code',
    selectTechStack: 'Select tech stack',
    languageSettings: 'Language',
    languageDescription: 'Select interface language',
    selectLanguage: 'Select language',
    autoInteractionHint: 'Common tabs/segmented controls are triggered automatically; add data-admin-clone-trigger or data-auto-trigger to force-click a specific button.',
    contactSectionTitle: 'Contact',
    contactEmailLabel: 'Email',
    contactGitHubLabel: 'GitHub',
    
    // Tech stacks
    techReactAntd: 'React + Ant Design',
    techVueElement: 'Vue 3 + Element Plus',
    techVueAntdv: 'Vue 3 + Ant Design Vue',
    techPythonFlask: 'Python + Flask',
    techPythonDjango: 'Python + Django',
    settingsDisclaimer: 'This extension only scaffolds the frontend UI; please integrate your own server APIs and business logic.',
    
    // Export
    exportTitle: 'Export Project',
    exportProjectName: 'Project Name',
    exportProjectNamePlaceholder: 'Enter project name',
    exportCancel: 'Cancel',
    exportConfirm: 'Export',
    exportSuccess: 'Project exported successfully',
    exportFailed: 'Export failed',
    exporting: 'Exporting...',
  },
};

export const languageNames: Record<Language, string> = {
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  'en': 'English',
};
