/**
 * Icon Mapper - Map CSS icon classes to Ant Design icons
 * 
 * Maps various icon formats to Ant Design icon component names:
 * - FontAwesome: fa-xxx
 * - Ant Design: anticon-xxx
 * - Element UI: el-icon-xxx
 * - Iconfont: icon-xxx
 * - Custom patterns
 */

// Mapping from icon identifiers to Ant Design icon names
const ICON_MAP: Record<string, string> = {
  // Dashboard / Home
  'dashboard': 'DashboardOutlined',
  'home': 'HomeOutlined',
  'index': 'HomeOutlined',
  'overview': 'DashboardOutlined',
  'desktop': 'DesktopOutlined',
  
  // User related
  'user': 'UserOutlined',
  'users': 'TeamOutlined',
  'person': 'UserOutlined',
  'account': 'UserOutlined',
  'profile': 'UserOutlined',
  'member': 'UserOutlined',
  'team': 'TeamOutlined',
  'group': 'TeamOutlined',
  'contacts': 'ContactsOutlined',
  
  // Settings / Config
  'setting': 'SettingOutlined',
  'settings': 'SettingOutlined',
  'config': 'SettingOutlined',
  'configuration': 'SettingOutlined',
  'preference': 'SettingOutlined',
  'gear': 'SettingOutlined',
  'cog': 'SettingOutlined',
  'tool': 'ToolOutlined',
  'tools': 'ToolOutlined',
  'wrench': 'ToolOutlined',
  
  // Data / Table
  'table': 'TableOutlined',
  'list': 'UnorderedListOutlined',
  'ordered-list': 'OrderedListOutlined',
  'grid': 'AppstoreOutlined',
  'data': 'DatabaseOutlined',
  'database': 'DatabaseOutlined',
  'db': 'DatabaseOutlined',
  
  // Form / Edit
  'form': 'FormOutlined',
  'edit': 'EditOutlined',
  'write': 'EditOutlined',
  'pen': 'EditOutlined',
  'pencil': 'EditOutlined',
  'input': 'FormOutlined',
  
  // Chart / Statistics
  'chart': 'BarChartOutlined',
  'bar-chart': 'BarChartOutlined',
  'line-chart': 'LineChartOutlined',
  'pie-chart': 'PieChartOutlined',
  'area-chart': 'AreaChartOutlined',
  'graph': 'LineChartOutlined',
  'statistic': 'BarChartOutlined',
  'analytics': 'FundOutlined',
  'fund': 'FundOutlined',
  'stock': 'StockOutlined',
  
  // File / Document
  'file': 'FileOutlined',
  'file-text': 'FileTextOutlined',
  'document': 'FileTextOutlined',
  'folder': 'FolderOutlined',
  'folder-open': 'FolderOpenOutlined',
  'attachment': 'PaperClipOutlined',
  'paperclip': 'PaperClipOutlined',
  'copy': 'CopyOutlined',
  'snippet': 'SnippetsOutlined',
  
  // Message / Notification
  'message': 'MessageOutlined',
  'mail': 'MailOutlined',
  'email': 'MailOutlined',
  'inbox': 'InboxOutlined',
  'notification': 'BellOutlined',
  'bell': 'BellOutlined',
  'alert': 'AlertOutlined',
  'comment': 'CommentOutlined',
  'comments': 'CommentOutlined',
  
  // Shop / E-commerce
  'shop': 'ShopOutlined',
  'shopping': 'ShoppingOutlined',
  'shopping-cart': 'ShoppingCartOutlined',
  'cart': 'ShoppingCartOutlined',
  'order': 'ShoppingOutlined',
  'orders': 'ShoppingOutlined',
  'product': 'ShopOutlined',
  'goods': 'ShopOutlined',
  'gift': 'GiftOutlined',
  
  // Money / Finance
  'money': 'MoneyCollectOutlined',
  'dollar': 'DollarOutlined',
  'pay': 'PayCircleOutlined',
  'payment': 'PayCircleOutlined',
  'wallet': 'WalletOutlined',
  'finance': 'AccountBookOutlined',
  'account-book': 'AccountBookOutlined',
  'transaction': 'TransactionOutlined',
  'bank': 'BankOutlined',
  'credit-card': 'CreditCardOutlined',
  
  // Calendar / Time
  'calendar': 'CalendarOutlined',
  'date': 'CalendarOutlined',
  'schedule': 'ScheduleOutlined',
  'event': 'CalendarOutlined',
  'clock': 'ClockCircleOutlined',
  'time': 'ClockCircleOutlined',
  'history': 'HistoryOutlined',
  
  // Search
  'search': 'SearchOutlined',
  'find': 'SearchOutlined',
  'query': 'SearchOutlined',
  'filter': 'FilterOutlined',
  'zoom': 'ZoomInOutlined',
  
  // Security / Lock
  'lock': 'LockOutlined',
  'unlock': 'UnlockOutlined',
  'security': 'SafetyOutlined',
  'safety': 'SafetyOutlined',
  'shield': 'SafetyCertificateOutlined',
  'key': 'KeyOutlined',
  'permission': 'KeyOutlined',
  'auth': 'SafetyOutlined',
  'audit': 'AuditOutlined',
  
  // API / Development
  'api': 'ApiOutlined',
  'code': 'CodeOutlined',
  'bug': 'BugOutlined',
  'debug': 'BugOutlined',
  'console': 'CodeOutlined',
  'terminal': 'CodeOutlined',
  'deployment': 'DeploymentUnitOutlined',
  'build': 'BuildOutlined',
  'experiment': 'ExperimentOutlined',
  
  // Cloud / Network
  'cloud': 'CloudOutlined',
  'cloud-upload': 'CloudUploadOutlined',
  'cloud-download': 'CloudDownloadOutlined',
  'upload': 'UploadOutlined',
  'download': 'DownloadOutlined',
  'global': 'GlobalOutlined',
  'internet': 'GlobalOutlined',
  'link': 'LinkOutlined',
  'disconnect': 'DisconnectOutlined',
  
  // Media
  'picture': 'PictureOutlined',
  'image': 'PictureOutlined',
  'photo': 'PictureOutlined',
  'camera': 'CameraOutlined',
  'video': 'VideoCameraOutlined',
  'play': 'PlayCircleOutlined',
  'sound': 'SoundOutlined',
  'audio': 'SoundOutlined',
  
  // Layout / UI
  'layout': 'LayoutOutlined',
  'appstore': 'AppstoreOutlined',
  'app': 'AppstoreOutlined',
  'menu': 'MenuOutlined',
  'bars': 'MenuOutlined',
  'more': 'MoreOutlined',
  'ellipsis': 'EllipsisOutlined',
  'expand': 'ExpandOutlined',
  'compress': 'CompressOutlined',
  'fullscreen': 'FullscreenOutlined',
  
  // Actions
  'plus': 'PlusOutlined',
  'add': 'PlusOutlined',
  'minus': 'MinusOutlined',
  'remove': 'MinusOutlined',
  'delete': 'DeleteOutlined',
  'trash': 'DeleteOutlined',
  'close': 'CloseOutlined',
  'check': 'CheckOutlined',
  'save': 'SaveOutlined',
  'reload': 'ReloadOutlined',
  'refresh': 'ReloadOutlined',
  'sync': 'SyncOutlined',
  'undo': 'UndoOutlined',
  'redo': 'RedoOutlined',
  
  // Arrows / Direction
  'left': 'LeftOutlined',
  'right': 'RightOutlined',
  'up': 'UpOutlined',
  'down': 'DownOutlined',
  'arrow-left': 'ArrowLeftOutlined',
  'arrow-right': 'ArrowRightOutlined',
  'arrow-up': 'ArrowUpOutlined',
  'arrow-down': 'ArrowDownOutlined',
  'swap': 'SwapOutlined',
  
  // Status
  'info': 'InfoCircleOutlined',
  'question': 'QuestionCircleOutlined',
  'warning': 'WarningOutlined',
  'exclamation': 'ExclamationCircleOutlined',
  'error': 'CloseCircleOutlined',
  'success': 'CheckCircleOutlined',
  'loading': 'LoadingOutlined',
  
  // Social
  'wechat': 'WechatOutlined',
  'weibo': 'WeiboOutlined',
  'qq': 'QqOutlined',
  'alipay': 'AlipayOutlined',
  'taobao': 'TaobaoOutlined',
  'github': 'GithubOutlined',
  'google': 'GoogleOutlined',
  'twitter': 'TwitterOutlined',
  'facebook': 'FacebookOutlined',
  'linkedin': 'LinkedinOutlined',
  'youtube': 'YoutubeOutlined',
  'slack': 'SlackOutlined',
  
  // Misc
  'star': 'StarOutlined',
  'heart': 'HeartOutlined',
  'like': 'LikeOutlined',
  'dislike': 'DislikeOutlined',
  'eye': 'EyeOutlined',
  'eye-invisible': 'EyeInvisibleOutlined',
  'print': 'PrinterOutlined',
  'printer': 'PrinterOutlined',
  'qrcode': 'QrcodeOutlined',
  'scan': 'ScanOutlined',
  'barcode': 'BarcodeOutlined',
  'tag': 'TagOutlined',
  'tags': 'TagsOutlined',
  'environment': 'EnvironmentOutlined',
  'location': 'EnvironmentOutlined',
  'map': 'EnvironmentOutlined',
  'rocket': 'RocketOutlined',
  'fire': 'FireOutlined',
  'thunderbolt': 'ThunderboltOutlined',
  'crown': 'CrownOutlined',
  'trophy': 'TrophyOutlined',
  'smile': 'SmileOutlined',
  'frown': 'FrownOutlined',
  'meh': 'MehOutlined',
};

// Filled variants for some icons (for reference)
// const FILLED_ICONS: Set<string> = new Set([
//   'DashboardFilled', 'HomeFilled', 'SettingFilled', 'UserFilled',
//   'HeartFilled', 'StarFilled', 'LikeFilled', 'CheckCircleFilled',
//   'CloseCircleFilled', 'InfoCircleFilled', 'WarningFilled',
// ]);

/**
 * Normalize icon identifier (remove common prefixes/suffixes)
 */
function normalizeIconId(iconClass: string): string {
  return iconClass
    .toLowerCase()
    .replace(/^(anticon-|fa-|el-icon-|icon-|ri-|bi-)/, '')
    .replace(/-(outlined|filled|twotone|o|s|r|l)$/, '')
    .replace(/[_\s]/g, '-')
    .trim();
}

/**
 * Map an icon class string to Ant Design icon component name
 */
export function mapIconToAntd(iconClass: string): string | undefined {
  if (!iconClass) return undefined;
  
  const normalized = normalizeIconId(iconClass);
  
  // Direct mapping
  if (ICON_MAP[normalized]) {
    return ICON_MAP[normalized];
  }
  
  // Try partial matches
  for (const [key, value] of Object.entries(ICON_MAP)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return value;
    }
  }
  
  // Check if it's already an Ant Design icon name
  if (iconClass.endsWith('Outlined') || iconClass.endsWith('Filled') || iconClass.endsWith('TwoTone')) {
    return iconClass;
  }
  
  return undefined;
}

/**
 * Map multiple icon classes and return the best match
 */
export function mapIconClassesToAntd(classes: string[]): string | undefined {
  for (const cls of classes) {
    const mapped = mapIconToAntd(cls);
    if (mapped) return mapped;
  }
  return undefined;
}

/**
 * Extract icon classes from an element
 */
export function extractIconClasses(element: Element): string[] {
  const classes: string[] = [];
  
  // Check the element itself
  if (element.className && typeof element.className === 'string') {
    classes.push(...element.className.split(/\s+/).filter(c => 
      c.includes('icon') || c.includes('anticon') || c.startsWith('fa-') || c.startsWith('el-icon')
    ));
  }
  
  // Check child icon elements
  const iconElements = element.querySelectorAll('[class*="icon"], i, svg, .anticon');
  iconElements.forEach(iconEl => {
    if (iconEl.className && typeof iconEl.className === 'string') {
      classes.push(...iconEl.className.split(/\s+/));
    }
    
    // Check SVG use href
    const useEl = iconEl.querySelector('use');
    if (useEl) {
      const href = useEl.getAttribute('href') || useEl.getAttribute('xlink:href');
      if (href) {
        classes.push(href.replace('#', ''));
      }
    }
  });
  
  return [...new Set(classes)]; // Remove duplicates
}

/**
 * Get Ant Design icon import statement
 */
export function getIconImport(iconName: string): string {
  return `import { ${iconName} } from '@ant-design/icons';`;
}

/**
 * Get multiple icon imports as a single statement
 */
export function getIconImports(iconNames: string[]): string {
  const uniqueIcons = [...new Set(iconNames)].filter(Boolean);
  if (uniqueIcons.length === 0) return '';
  
  return `import { ${uniqueIcons.join(', ')} } from '@ant-design/icons';`;
}

/**
 * Generate icon component JSX
 */
export function generateIconJsx(iconName: string): string {
  if (!iconName) return '';
  return `<${iconName} />`;
}

/**
 * Check if icon name is valid Ant Design icon
 */
export function isValidAntdIcon(iconName: string): boolean {
  return iconName.endsWith('Outlined') || 
         iconName.endsWith('Filled') || 
         iconName.endsWith('TwoTone');
}

/**
 * Get icon variant (Outlined, Filled, TwoTone)
 */
export function getIconVariant(iconName: string): 'Outlined' | 'Filled' | 'TwoTone' | undefined {
  if (iconName.endsWith('Outlined')) return 'Outlined';
  if (iconName.endsWith('Filled')) return 'Filled';
  if (iconName.endsWith('TwoTone')) return 'TwoTone';
  return undefined;
}

/**
 * Convert icon to different variant
 */
export function convertIconVariant(iconName: string, variant: 'Outlined' | 'Filled' | 'TwoTone'): string {
  const base = iconName.replace(/(Outlined|Filled|TwoTone)$/, '');
  return `${base}${variant}`;
}

export default {
  mapIconToAntd,
  mapIconClassesToAntd,
  extractIconClasses,
  getIconImport,
  getIconImports,
  generateIconJsx,
  isValidAntdIcon,
  getIconVariant,
  convertIconVariant,
};
