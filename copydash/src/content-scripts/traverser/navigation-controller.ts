/**
 * Navigation Controller - Handle menu item clicks and navigation
 * 
 * Supports:
 * - Direct link clicks
 * - SPA route navigation
 * - Hash-based routing
 * - Programmatic navigation via onclick handlers
 */

import type { MenuItem } from '@core/types/menu';
import { waitForUrlChange, waitForDomStability } from './load-detector';

export interface NavigationOptions {
  /** Timeout for navigation in ms */
  timeout?: number;
  /** Delay before clicking next item */
  clickDelay?: number;
  /** Whether to wait for URL change */
  waitForUrlChange?: boolean;
  /** Whether to scroll element into view */
  scrollIntoView?: boolean;
}

export interface NavigationResult {
  success: boolean;
  url: string;
  error?: string;
  duration: number;
}

const DEFAULT_OPTIONS: Required<NavigationOptions> = {
  timeout: 30000,
  clickDelay: 500,
  waitForUrlChange: true,
  scrollIntoView: true,
};

/**
 * Find the clickable element for a menu item
 */
function findClickableElement(menuItem: MenuItem): Element | null {
  // Try the source selector first
  if (menuItem.sourceSelector) {
    const element = document.querySelector(menuItem.sourceSelector);
    if (element) return element;
  }
  
  // Try to find by path
  if (menuItem.path) {
    const link = document.querySelector(`a[href="${menuItem.path}"]`);
    if (link) return link;
    
    // Try partial match
    const partialLink = document.querySelector(`a[href*="${menuItem.path}"]`);
    if (partialLink) return partialLink;
  }
  
  // Try to find by title text
  if (menuItem.title) {
    const allMenuItems = document.querySelectorAll(
      '.ant-menu-item, .ant-menu-submenu-title, [class*="menu-item"], li a'
    );
    
    for (const item of allMenuItems) {
      if (item.textContent?.trim().includes(menuItem.title)) {
        return item;
      }
    }
  }
  
  return null;
}

/**
 * Check if element is visible and clickable
 */
function isElementClickable(element: Element): boolean {
  const rect = element.getBoundingClientRect();
  
  // Check if visible
  if (rect.width === 0 || rect.height === 0) return false;
  
  // Check if in viewport
  if (rect.top < 0 || rect.left < 0) return false;
  if (rect.bottom > window.innerHeight || rect.right > window.innerWidth) {
    // Element is outside viewport but might be scrollable
  }
  
  // Check computed style
  const style = window.getComputedStyle(element);
  if (style.display === 'none' || style.visibility === 'hidden') return false;
  if (parseFloat(style.opacity) === 0) return false;
  
  return true;
}

/**
 * Expand parent submenus if collapsed
 */
async function expandParentMenus(element: Element): Promise<void> {
  // Find parent submenu containers
  let parent = element.parentElement;
  const submenusToExpand: Element[] = [];
  
  while (parent) {
    // Ant Design submenu
    if (parent.classList.contains('ant-menu-submenu')) {
      const isCollapsed = !parent.classList.contains('ant-menu-submenu-open');
      if (isCollapsed) {
        const title = parent.querySelector('.ant-menu-submenu-title');
        if (title) submenusToExpand.unshift(title);
      }
    }
    
    // Element UI submenu
    if (parent.classList.contains('el-submenu')) {
      const isCollapsed = !parent.classList.contains('is-opened');
      if (isCollapsed) {
        const title = parent.querySelector('.el-submenu__title');
        if (title) submenusToExpand.unshift(title);
      }
    }
    
    parent = parent.parentElement;
  }
  
  // Expand submenus from top to bottom
  for (const submenuTitle of submenusToExpand) {
    (submenuTitle as HTMLElement).click();
    await new Promise(resolve => setTimeout(resolve, 300)); // Wait for animation
  }
}

/**
 * Simulate a click on an element
 */
function simulateClick(element: Element): void {
  // Try native click first
  if (element instanceof HTMLElement) {
    element.click();
    return;
  }
  
  // Dispatch click event
  const clickEvent = new MouseEvent('click', {
    view: window,
    bubbles: true,
    cancelable: true,
  });
  element.dispatchEvent(clickEvent);
}

/**
 * Navigate to a menu item by clicking it
 */
export async function navigateToMenuItem(
  menuItem: MenuItem,
  options: NavigationOptions = {}
): Promise<NavigationResult> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  const startTime = Date.now();
  const startUrl = window.location.href;
  
  try {
    // Find the element to click
    const element = findClickableElement(menuItem);
    if (!element) {
      return {
        success: false,
        url: startUrl,
        error: `Could not find clickable element for menu item: ${menuItem.title}`,
        duration: Date.now() - startTime,
      };
    }
    
    // Expand parent menus if needed
    await expandParentMenus(element);
    
    // Scroll into view if needed
    if (opts.scrollIntoView) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    // Check if clickable
    if (!isElementClickable(element)) {
      return {
        success: false,
        url: startUrl,
        error: `Element is not clickable: ${menuItem.title}`,
        duration: Date.now() - startTime,
      };
    }
    
    // Click the element
    simulateClick(element);
    
    // Wait for navigation
    if (opts.waitForUrlChange && menuItem.path) {
      try {
        await Promise.race([
          waitForUrlChange(startUrl, { timeout: opts.timeout }),
          new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Navigation timeout')), opts.timeout)
          ),
        ]);
      } catch {
        // URL might not change for same-page navigation
        console.log('[Navigation] URL did not change, checking DOM stability');
      }
    }
    
    // Wait for page to load
    await waitForDomStability({ stabilityDelay: 300, timeout: 5000 });
    
    // Add click delay
    if (opts.clickDelay > 0) {
      await new Promise(resolve => setTimeout(resolve, opts.clickDelay));
    }
    
    return {
      success: true,
      url: window.location.href,
      duration: Date.now() - startTime,
    };
  } catch (error) {
    return {
      success: false,
      url: window.location.href,
      error: error instanceof Error ? error.message : 'Unknown navigation error',
      duration: Date.now() - startTime,
    };
  }
}

/**
 * Navigate back to original URL
 */
export async function navigateBack(originalUrl: string): Promise<NavigationResult> {
  const startTime = Date.now();
  const currentUrl = window.location.href;
  
  if (currentUrl === originalUrl) {
    return {
      success: true,
      url: originalUrl,
      duration: 0,
    };
  }
  
  try {
    // Use history API if available
    window.history.back();
    
    await waitForUrlChange(currentUrl, { timeout: 5000 }).catch(() => {
      // If history.back() didn't work, navigate directly
      window.location.href = originalUrl;
    });
    
    await waitForDomStability({ stabilityDelay: 300 });
    
    return {
      success: true,
      url: window.location.href,
      duration: Date.now() - startTime,
    };
  } catch (error) {
    return {
      success: false,
      url: window.location.href,
      error: error instanceof Error ? error.message : 'Navigation back failed',
      duration: Date.now() - startTime,
    };
  }
}

/**
 * Check if current URL matches expected path
 */
export function urlMatchesPath(expectedPath: string): boolean {
  const currentUrl = window.location.href;
  const currentPath = window.location.pathname + window.location.hash;
  
  // Exact match
  if (currentPath === expectedPath) return true;
  if (currentUrl.endsWith(expectedPath)) return true;
  
  // Partial match (for parameterized routes)
  const normalizedExpected = expectedPath.replace(/\/+$/, '');
  const normalizedCurrent = currentPath.replace(/\/+$/, '');
  
  return normalizedCurrent === normalizedExpected || 
         normalizedCurrent.startsWith(normalizedExpected + '/');
}

export default {
  navigateToMenuItem,
  navigateBack,
  urlMatchesPath,
  findClickableElement,
  isElementClickable,
};
