/**
 * Menu Analyzer - Analyze and extract menu structure from admin panels
 * 
 * Supports common menu patterns:
 * - Ant Design Menu/Sider
 * - Element UI NavMenu
 * - Custom sidebar menus
 * - Horizontal navigation menus
 */

import type { MenuItem, Menu, MenuConfig } from '@core/types/menu';
import { generateSelector } from '@core/utils/dom-utils';

// Common menu selectors for different UI frameworks
const MENU_SELECTORS = {
  // Ant Design
  antdMenu: '.ant-menu',
  antdMenuItem: '.ant-menu-item',
  antdSubMenu: '.ant-menu-submenu',
  antdSubMenuTitle: '.ant-menu-submenu-title',
  antdMenuItemGroup: '.ant-menu-item-group',
  
  // Element UI
  elementMenu: '.el-menu',
  elementMenuItem: '.el-menu-item',
  elementSubMenu: '.el-submenu',
  
  // Common patterns
  sidebar: '[class*="sidebar"], [class*="sider"], [class*="side-menu"], aside',
  nav: 'nav, [class*="nav-menu"], [class*="navigation"]',
  menuItem: '[class*="menu-item"], [class*="nav-item"], li[role="menuitem"]',
  
  // Link patterns
  link: 'a[href]',
  routerLink: '[class*="router-link"], [data-route]',
};

// Icon class patterns to identify icon types
const ICON_CLASS_PATTERNS: Record<string, RegExp[]> = {
  dashboard: [/dashboard/i, /home/i, /index/i, /overview/i],
  user: [/user/i, /person/i, /account/i, /profile/i, /member/i],
  setting: [/setting/i, /config/i, /preference/i, /gear/i, /cog/i],
  table: [/table/i, /list/i, /grid/i, /data/i],
  form: [/form/i, /edit/i, /write/i, /input/i],
  chart: [/chart/i, /graph/i, /statistic/i, /analytics/i],
  file: [/file/i, /document/i, /folder/i, /attachment/i],
  message: [/message/i, /mail/i, /notification/i, /bell/i, /comment/i],
  shop: [/shop/i, /cart/i, /order/i, /product/i, /goods/i],
  money: [/money/i, /finance/i, /payment/i, /wallet/i, /dollar/i],
  team: [/team/i, /group/i, /organization/i, /department/i],
  calendar: [/calendar/i, /date/i, /schedule/i, /event/i],
  search: [/search/i, /find/i, /query/i],
  lock: [/lock/i, /security/i, /permission/i, /auth/i],
  api: [/api/i, /interface/i, /endpoint/i],
  database: [/database/i, /db/i, /storage/i],
  cloud: [/cloud/i, /upload/i, /download/i],
  tool: [/tool/i, /utility/i, /wrench/i],
};

/**
 * Extract icon type from element's icon classes
 */
function extractIconType(element: Element): string | undefined {
  // Check for icon element within the menu item
  const iconElement = element.querySelector('[class*="icon"], i, svg, .anticon');
  if (!iconElement) return undefined;
  
  const className = iconElement.className || '';
  const iconClasses = typeof className === 'string' ? className : '';
  
  // Check against known patterns
  for (const [iconType, patterns] of Object.entries(ICON_CLASS_PATTERNS)) {
    for (const pattern of patterns) {
      if (pattern.test(iconClasses)) {
        return iconType;
      }
    }
  }
  
  // Extract from specific icon class formats
  // Ant Design: anticon-xxx, .anticon-dashboard
  const antdMatch = iconClasses.match(/anticon-(\w+)/);
  if (antdMatch) return antdMatch[1];
  
  // FontAwesome: fa-xxx
  const faMatch = iconClasses.match(/fa-(\w+)/);
  if (faMatch) return faMatch[1];
  
  // Element UI: el-icon-xxx
  const elMatch = iconClasses.match(/el-icon-(\w+)/);
  if (elMatch) return elMatch[1];
  
  // iconfont: icon-xxx
  const iconfontMatch = iconClasses.match(/icon-(\w+)/);
  if (iconfontMatch) return iconfontMatch[1];
  
  return undefined;
}

/**
 * Extract href/path from menu item
 */
function extractPath(element: Element): string | undefined {
  // Direct link
  if (element.tagName === 'A') {
    return element.getAttribute('href') || undefined;
  }
  
  // Child link
  const link = element.querySelector('a[href]');
  if (link) {
    return link.getAttribute('href') || undefined;
  }
  
  // Data attributes
  const dataPath = element.getAttribute('data-path') || 
                   element.getAttribute('data-route') ||
                   element.getAttribute('data-href');
  if (dataPath) return dataPath;
  
  // Click handler with route (heuristic)
  const onClick = element.getAttribute('onclick') || '';
  const routeMatch = onClick.match(/['"]([/\w-]+)['"]/);
  if (routeMatch) return routeMatch[1];
  
  return undefined;
}

/**
 * Extract menu item title text
 */
function extractTitle(element: Element): string {
  // Try specific title elements first
  const titleElement = element.querySelector(
    '.ant-menu-title-content, .menu-title, .nav-text, [class*="title"], span:not([class*="icon"])'
  );
  
  if (titleElement) {
    return titleElement.textContent?.trim() || '';
  }
  
  // Get direct text content (excluding child elements)
  const clone = element.cloneNode(true) as Element;
  // Remove icon elements
  clone.querySelectorAll('[class*="icon"], i, svg, .anticon').forEach(el => el.remove());
  // Remove badges/counts
  clone.querySelectorAll('[class*="badge"], [class*="count"], sup').forEach(el => el.remove());
  
  return clone.textContent?.trim() || '';
}

/**
 * Check if element is a submenu container
 */
function isSubMenu(element: Element): boolean {
  // Check for common submenu patterns
  if (element.matches(MENU_SELECTORS.antdSubMenu) ||
      element.matches(MENU_SELECTORS.elementSubMenu)) {
    return true;
  }
  
  // Check for submenu indicators in class names
  const className = element.className || '';
  if (/submenu|sub-menu|has-child|has-submenu|expandable/i.test(className)) {
    return true;
  }
  
  // Check for nested list
  const nestedList = element.querySelector(':scope > ul, :scope > ol, :scope > div > ul');
  if (nestedList && nestedList.children.length > 0) {
    return true;
  }
  
  // Check for Ant Design submenu structure
  const antdSub = element.querySelector('.ant-menu-sub, .ant-menu-inline');
  if (antdSub) {
    return true;
  }
  
  // Check for expand/collapse icon indicating children
  const expandIcon = element.querySelector('[class*="expand"], [class*="arrow"], [class*="caret"], .ant-menu-submenu-arrow');
  if (expandIcon) {
    return true;
  }
  
  return false;
}

/**
 * Find child menu container within a submenu element
 */
function findChildContainer(element: Element): Element | null {
  // Try specific submenu containers
  const selectors = [
    '.ant-menu-sub',
    '.ant-menu-inline', 
    '.el-menu',
    '[class*="submenu-content"]',
    '[class*="sub-menu"]',
    ':scope > ul',
    ':scope > ol',
    ':scope > div > ul',
  ];
  
  for (const selector of selectors) {
    const container = element.querySelector(selector);
    if (container && container.children.length > 0) {
      return container;
    }
  }
  
  return null;
}

/**
 * Get direct child menu items from a container
 */
function getDirectChildMenuItems(container: Element): Element[] {
  // For Ant Design menu, get all direct menu items and submenus
  const antdItems = container.querySelectorAll(':scope > .ant-menu-item, :scope > .ant-menu-submenu, :scope > .ant-menu-item-group');
  if (antdItems.length > 0) {
    return Array.from(antdItems);
  }
  
  // For Element UI menu
  const elItems = container.querySelectorAll(':scope > .el-menu-item, :scope > .el-submenu');
  if (elItems.length > 0) {
    return Array.from(elItems);
  }
  
  // Generic: all direct li children
  const liItems = container.querySelectorAll(':scope > li');
  if (liItems.length > 0) {
    return Array.from(liItems);
  }
  
  // Fallback: direct children that look like menu items
  return Array.from(container.children).filter(child => {
    const tagName = child.tagName.toLowerCase();
    if (tagName === 'style' || tagName === 'script' || tagName === 'svg') return false;
    
    const className = child.className || '';
    const hasText = child.textContent?.trim();
    const isMenuLike = /menu|nav|item/i.test(className);
    
    return hasText && (tagName === 'li' || tagName === 'a' || isMenuLike);
  });
}

/**
 * Parse a single menu item element
 */
function parseMenuItem(element: Element, level: number = 0, parentId?: string): MenuItem | null {
  // For submenu, get title from the submenu title element
  let titleElement = element;
  if (element.matches(MENU_SELECTORS.antdSubMenu) || element.matches(MENU_SELECTORS.elementSubMenu)) {
    const submenuTitle = element.querySelector('.ant-menu-submenu-title, .el-submenu__title, [class*="submenu-title"]');
    if (submenuTitle) {
      titleElement = submenuTitle;
    }
  }
  
  const title = extractTitle(titleElement);
  if (!title) return null;
  
  const id = `menu-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const path = extractPath(element);
  const iconType = extractIconType(titleElement);
  const isActive = element.classList.contains('ant-menu-item-selected') ||
                   element.classList.contains('ant-menu-submenu-selected') ||
                   element.classList.contains('ant-menu-submenu-open') ||
                   element.classList.contains('active') ||
                   element.classList.contains('is-active') ||
                   element.getAttribute('aria-selected') === 'true';
  
  const menuItem: MenuItem = {
    id,
    title,
    path,
    icon: iconType,
    level,
    parentId,
    isActive,
    sourceSelector: generateSelector(element),
  };
  
  // Check for children (submenu)
  if (isSubMenu(element)) {
    const childContainer = findChildContainer(element);
    
    if (childContainer) {
      const childElements = getDirectChildMenuItems(childContainer);
      
      const children: MenuItem[] = [];
      childElements.forEach(childEl => {
        // Skip dividers and separators
        if (childEl.classList.contains('ant-menu-item-divider') ||
            childEl.classList.contains('divider') ||
            childEl.classList.contains('separator')) {
          return;
        }
        
        const child = parseMenuItem(childEl, level + 1, id);
        if (child) children.push(child);
      });
      
      if (children.length > 0) {
        menuItem.children = children;
      }
    }
  }
  
  return menuItem;
}

/**
 * Find menu container element
 */
function findMenuContainer(): Element | null {
  // Try to find the main sidebar menu first
  const siderMenu = document.querySelector('.ant-layout-sider .ant-menu');
  if (siderMenu && siderMenu.children.length > 0) {
    console.log('[Menu Analyzer] Found sider menu');
    return siderMenu;
  }
  
  // Try common sidebar selectors
  const sidebarSelectors = [
    '[class*="sidebar"] .ant-menu',
    '[class*="sider"] .ant-menu', 
    'aside .ant-menu',
    '.ant-menu-inline',
    '.ant-menu-vertical',
  ];
  
  for (const selector of sidebarSelectors) {
    const menu = document.querySelector(selector);
    if (menu && menu.children.length > 2) {
      console.log('[Menu Analyzer] Found menu with selector:', selector);
      return menu;
    }
  }
  
  // Try to find the largest ant-menu (likely the main navigation)
  const allAntMenus = document.querySelectorAll('.ant-menu:not(.ant-menu-sub):not(.ant-menu-submenu-popup)');
  let bestMenu: Element | null = null;
  let maxItems = 0;
  
  allAntMenus.forEach(menu => {
    const itemCount = menu.querySelectorAll('.ant-menu-item, .ant-menu-submenu').length;
    if (itemCount > maxItems) {
      maxItems = itemCount;
      bestMenu = menu;
    }
  });
  
  if (bestMenu && maxItems > 2) {
    console.log('[Menu Analyzer] Found best ant-menu with', maxItems, 'items');
    return bestMenu;
  }
  
  // Element UI fallback
  const elMenu = document.querySelector('.el-menu:not(.el-menu--popup)');
  if (elMenu && elMenu.children.length > 0) {
    console.log('[Menu Analyzer] Found Element UI menu');
    return elMenu;
  }
  
  // Generic sidebar fallback
  const sidebar = document.querySelector('[class*="sidebar"], [class*="sider"], aside');
  if (sidebar) {
    const menuInSidebar = sidebar.querySelector('ul, nav, [class*="menu"]');
    if (menuInSidebar && menuInSidebar.children.length > 0) {
      console.log('[Menu Analyzer] Found menu in sidebar');
      return menuInSidebar;
    }
  }
  
  return null;
}

/**
 * Detect menu type (vertical sidebar vs horizontal nav)
 */
function detectMenuType(container: Element): 'sidebar' | 'horizontal' | 'inline' {
  const computedStyle = window.getComputedStyle(container);
  const isHorizontal = computedStyle.flexDirection === 'row' ||
                       container.classList.contains('ant-menu-horizontal') ||
                       container.classList.contains('el-menu--horizontal');
  
  if (isHorizontal) return 'horizontal';
  
  const isInline = container.classList.contains('ant-menu-inline') ||
                   container.classList.contains('ant-menu-vertical') ||
                   container.closest('.ant-layout-sider');
  
  return isInline ? 'sidebar' : 'inline';
}

/**
 * Analyze the page menu structure
 */
export function analyzeMenu(): Menu | null {
  const menuContainer = findMenuContainer();
  
  if (!menuContainer) {
    console.log('[Menu Analyzer] No menu container found');
    return null;
  }
  
  console.log('[Menu Analyzer] Analyzing menu container:', menuContainer.className);
  
  const menuType = detectMenuType(menuContainer);
  const items: MenuItem[] = [];
  
  // Get top-level menu items - look for direct children that are menu items
  const topLevelElements = getDirectChildMenuItems(menuContainer);
  
  console.log('[Menu Analyzer] Found top-level elements:', topLevelElements.length);
  
  topLevelElements.forEach((element, index) => {
    // Skip non-menu items
    if (element.classList.contains('ant-menu-item-divider') ||
        element.classList.contains('divider')) {
      return;
    }
    
    // Log for debugging
    const text = element.textContent?.trim().substring(0, 30);
    console.log(`[Menu Analyzer] Processing item ${index}: "${text}"`, element.className);
    
    const menuItem = parseMenuItem(element, 0);
    if (menuItem) {
      items.push(menuItem);
      console.log(`[Menu Analyzer] Parsed: "${menuItem.title}", children: ${menuItem.children?.length || 0}`);
    }
  });
  
  if (items.length === 0) {
    console.log('[Menu Analyzer] No menu items found');
    return null;
  }
  
  // Build menu object
  const menu: Menu = {
    id: `menu-${Date.now()}`,
    items,
    type: menuType,
    sourceSelector: generateSelector(menuContainer),
    analyzedAt: Date.now(),
  };
  
  const totalItems = countAllItems(items);
  console.log('[Menu Analyzer] Menu analysis complete:', {
    type: menuType,
    topLevelCount: items.length,
    totalItems: totalItems,
  });
  
  return menu;
}

/**
 * Count total menu items including nested children
 */
function countAllItems(items: MenuItem[]): number {
  let count = items.length;
  for (const item of items) {
    if (item.children) {
      count += countAllItems(item.children);
    }
  }
  return count;
}

/**
 * Get menu configuration for code generation
 */
export function getMenuConfig(menu: Menu): MenuConfig {
  return {
    mode: menu.type === 'horizontal' ? 'horizontal' : 'inline',
    theme: detectMenuTheme(),
    collapsed: isMenuCollapsed(),
    items: menu.items,
  };
}

/**
 * Detect menu theme (light/dark)
 */
function detectMenuTheme(): 'light' | 'dark' {
  const menuContainer = findMenuContainer();
  if (!menuContainer) return 'light';
  
  // Check for dark theme classes
  if (menuContainer.classList.contains('ant-menu-dark') ||
      menuContainer.closest('.ant-layout-sider-dark')) {
    return 'dark';
  }
  
  // Check background color
  const bgColor = window.getComputedStyle(menuContainer).backgroundColor;
  if (bgColor) {
    // Parse RGB values
    const match = bgColor.match(/\d+/g);
    if (match && match.length >= 3) {
      const [r, g, b] = match.map(Number);
      // Dark if average brightness is low
      const brightness = (r + g + b) / 3;
      if (brightness < 100) return 'dark';
    }
  }
  
  return 'light';
}

/**
 * Check if menu is collapsed
 */
function isMenuCollapsed(): boolean {
  const sider = document.querySelector('.ant-layout-sider');
  if (sider) {
    return sider.classList.contains('ant-layout-sider-collapsed');
  }
  
  const menuContainer = findMenuContainer();
  if (menuContainer) {
    return menuContainer.classList.contains('ant-menu-inline-collapsed') ||
           menuContainer.classList.contains('collapsed');
  }
  
  return false;
}

/**
 * Find active menu item
 */
export function findActiveMenuItem(): MenuItem | null {
  const menu = analyzeMenu();
  if (!menu) return null;
  
  function findActive(items: MenuItem[]): MenuItem | null {
    for (const item of items) {
      if (item.isActive) return item;
      if (item.children) {
        const active = findActive(item.children);
        if (active) return active;
      }
    }
    return null;
  }
  
  return findActive(menu.items);
}

/**
 * Get all navigable menu items (with paths)
 */
export function getNavigableItems(menu: Menu): MenuItem[] {
  const navigable: MenuItem[] = [];
  
  function collect(items: MenuItem[]) {
    for (const item of items) {
      if (item.path && !item.path.startsWith('#') && !item.path.startsWith('javascript:')) {
        navigable.push(item);
      }
      if (item.children) {
        collect(item.children);
      }
    }
  }
  
  collect(menu.items);
  return navigable;
}
