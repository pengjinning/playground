/**
 * Menu Types - Types for menu structure recognition
 * Based on data-model.md and contracts/menu-structure.json
 */

/**
 * Menu item with potential nested children
 */
export interface MenuItem {
  id: string;
  key?: string;
  title: string; // Display text
  label?: string; // Alias for title
  path?: string; // URL path if navigable
  icon?: string; // Icon name or class
  children?: MenuItem[];
  parentId?: string; // Parent menu item id
  level: number; // Nesting level (0 = root)
  order?: number; // Sort order within parent
  isExpanded?: boolean;
  isSelected?: boolean;
  isActive?: boolean; // Currently active/selected
  sourceSelector?: string; // CSS selector for the source element
}

/**
 * Menu type
 */
export type MenuType = 'sidebar' | 'horizontal' | 'inline';

/**
 * Complete menu structure
 */
export interface Menu {
  id: string;
  sessionId?: string;
  rootUrl?: string; // Base URL of the admin panel
  items: MenuItem[];
  type: MenuType; // Menu layout type
  totalItems?: number;
  maxDepth?: number;
  sourceSelector?: string; // CSS selector for menu container
  analyzedAt: number; // Timestamp
}

/**
 * Menu detection configuration
 */
export interface MenuConfig {
  /**
   * Menu mode
   */
  mode: 'horizontal' | 'inline' | 'vertical';
  
  /**
   * Menu theme
   */
  theme: 'light' | 'dark';
  
  /**
   * Whether menu is collapsed
   */
  collapsed: boolean;
  
  /**
   * Menu items
   */
  items: MenuItem[];
  
  /**
   * CSS selectors to identify menu containers (legacy)
   */
  containerSelectors?: string[];
  
  /**
   * CSS selectors for menu items (legacy)
   */
  itemSelectors?: string[];
  
  /**
   * CSS selectors for submenu containers (legacy)
   */
  submenuSelectors?: string[];
  
  /**
   * CSS selectors for menu icons (legacy)
   */
  iconSelectors?: string[];
  
  /**
   * Maximum depth to traverse (legacy)
   */
  maxDepth?: number;
}

/**
 * Default menu detection configuration (for legacy support)
 */
export const DEFAULT_MENU_DETECTION_CONFIG = {
  containerSelectors: [
    '.ant-menu',
    '.el-menu',
    '.arco-menu',
    '[role="navigation"]',
    'nav',
    '.sidebar-menu',
    '.side-menu',
  ],
  itemSelectors: [
    '.ant-menu-item',
    '.ant-menu-submenu',
    '.el-menu-item',
    '.el-submenu',
    '.arco-menu-item',
    '[role="menuitem"]',
  ],
  submenuSelectors: [
    '.ant-menu-sub',
    '.el-menu--popup',
    '.arco-menu-pop',
    '[role="menu"]',
  ],
  iconSelectors: [
    '.anticon',
    '.el-icon',
    '.arco-icon',
    'svg',
    '[class*="icon"]',
  ],
  maxDepth: 5,
};

/**
 * Default menu config for code generation
 */
export const DEFAULT_MENU_CONFIG: MenuConfig = {
  mode: 'inline',
  theme: 'light',
  collapsed: false,
  items: [],
};

/**
 * Menu analysis result
 */
export interface MenuAnalysisResult {
  success: boolean;
  menu?: Menu;
  error?: string;
  duration?: number;
  warning?: string;
  fallback?: boolean;
}

/**
 * Menu item click action for traversal
 */
export interface MenuClickAction {
  menuItemId: string;
  selector: string;
  expectedUrl?: string;
  timeout?: number;
}
