/**
 * DOM Analyzer - Base analyzer for extracting page structure
 */

import type { DOMSnapshot, LayoutInfo, LayoutRegion } from '@core/types/analysis';
import { 
  getBoundingBox, 
  isElementVisible, 
  getUniqueSelector,
  findVisibleElements 
} from '@core/utils/dom-utils';

/**
 * Layout detection selectors for common admin frameworks
 */
const LAYOUT_SELECTORS = {
  header: [
    '.ant-layout-header',
    '.el-header',
    '.arco-layout-header',
    'header',
    '[role="banner"]',
    '.header',
    '.top-bar',
    '.navbar',
  ],
  sidebar: [
    '.ant-layout-sider',
    '.el-aside',
    '.arco-layout-sider',
    'aside',
    '[role="navigation"]',
    '.sidebar',
    '.side-menu',
    '.nav-menu',
  ],
  content: [
    '.ant-layout-content',
    '.el-main',
    '.arco-layout-content',
    'main',
    '[role="main"]',
    '.content',
    '.main-content',
    '.page-content',
  ],
  footer: [
    '.ant-layout-footer',
    '.el-footer',
    '.arco-layout-footer',
    'footer',
    '[role="contentinfo"]',
    '.footer',
  ],
  breadcrumb: [
    '.ant-breadcrumb',
    '.el-breadcrumb',
    '.arco-breadcrumb',
    '[aria-label="breadcrumb"]',
    '.breadcrumb',
  ],
};

/**
 * Capture current DOM snapshot
 */
export function captureDOMSnapshot(): DOMSnapshot {
  return {
    html: document.documentElement.outerHTML,
    url: window.location.href,
    title: document.title,
    timestamp: Date.now(),
    viewport: {
      width: window.innerWidth,
      height: window.innerHeight,
    },
  };
}

/**
 * Find layout region element
 */
function findLayoutElement(selectors: string[]): Element | null {
  for (const selector of selectors) {
    const elements = findVisibleElements(selector);
    if (elements.length > 0) {
      return elements[0];
    }
  }
  return null;
}

/**
 * Analyze page layout structure
 */
export function analyzeLayout(): LayoutInfo {
  const regions: LayoutRegion[] = [];
  
  // Find header
  const header = findLayoutElement(LAYOUT_SELECTORS.header);
  const hasHeader = header !== null;
  if (header) {
    regions.push({
      type: 'header',
      selector: getUniqueSelector(header),
      boundingBox: getBoundingBox(header),
    });
  }
  
  // Find sidebar
  const sidebar = findLayoutElement(LAYOUT_SELECTORS.sidebar);
  const hasSidebar = sidebar !== null;
  let sidebarPosition: 'left' | 'right' | undefined;
  let sidebarWidth: number | undefined;
  
  if (sidebar) {
    const box = getBoundingBox(sidebar);
    sidebarWidth = box.width;
    sidebarPosition = box.x < window.innerWidth / 2 ? 'left' : 'right';
    
    regions.push({
      type: 'sidebar',
      selector: getUniqueSelector(sidebar),
      boundingBox: box,
    });
  }
  
  // Find content area
  const content = findLayoutElement(LAYOUT_SELECTORS.content);
  if (content) {
    regions.push({
      type: 'content',
      selector: getUniqueSelector(content),
      boundingBox: getBoundingBox(content),
    });
  }
  
  // Find footer
  const footer = findLayoutElement(LAYOUT_SELECTORS.footer);
  const hasFooter = footer !== null;
  if (footer) {
    regions.push({
      type: 'footer',
      selector: getUniqueSelector(footer),
      boundingBox: getBoundingBox(footer),
    });
  }
  
  // Find breadcrumb
  const breadcrumb = findLayoutElement(LAYOUT_SELECTORS.breadcrumb);
  if (breadcrumb) {
    regions.push({
      type: 'breadcrumb',
      selector: getUniqueSelector(breadcrumb),
      boundingBox: getBoundingBox(breadcrumb),
    });
  }
  
  // Calculate header height
  let headerHeight: number | undefined;
  if (header) {
    headerHeight = getBoundingBox(header).height;
  }
  
  return {
    hasHeader,
    hasSidebar,
    hasFooter,
    sidebarPosition,
    sidebarWidth,
    headerHeight,
    regions,
  };
}

/**
 * Get the main content container element
 */
export function getContentContainer(): Element {
  // Try to find the main content area
  const content = findLayoutElement(LAYOUT_SELECTORS.content);
  if (content) {
    return content;
  }
  
  // Fallback: find the largest visible container
  const containers = document.querySelectorAll('div, section, main, article');
  let largest: Element | null = null;
  let largestArea = 0;
  
  for (const container of containers) {
    if (!isElementVisible(container)) continue;
    
    const rect = container.getBoundingClientRect();
    const area = rect.width * rect.height;
    
    // Skip very small or full-page containers
    if (area < 10000 || area > window.innerWidth * window.innerHeight * 0.9) continue;
    
    if (area > largestArea) {
      largestArea = area;
      largest = container;
    }
  }
  
  return largest || document.body;
}

/**
 * Detect the UI framework being used on the page
 */
export function detectUIFramework(): 'antd' | 'element' | 'arco' | 'unknown' {
  // Check for Ant Design
  if (document.querySelector('.ant-layout, .ant-btn, .ant-table')) {
    return 'antd';
  }
  
  // Check for Element Plus
  if (document.querySelector('.el-container, .el-button, .el-table')) {
    return 'element';
  }
  
  // Check for Arco Design
  if (document.querySelector('.arco-layout, .arco-btn, .arco-table')) {
    return 'arco';
  }
  
  return 'unknown';
}

/**
 * Get page metadata
 */
export function getPageMetadata(): {
  url: string;
  title: string;
  path: string;
  framework: string;
} {
  return {
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    framework: detectUIFramework(),
  };
}
