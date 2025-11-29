/**
 * Layout Analyzer - Analyze page layout structure
 */

import type { LayoutInfo, LayoutRegion } from '@core/types/analysis';
import { 
  getBoundingBox, 
  getUniqueSelector, 
  isElementVisible,
  findVisibleElements 
} from '@core/utils/dom-utils';
import { isFixedOrSticky } from '@core/utils/css-parser';

/**
 * Layout detection configuration
 */
interface LayoutDetectionConfig {
  headerSelectors: string[];
  sidebarSelectors: string[];
  contentSelectors: string[];
  footerSelectors: string[];
  breadcrumbSelectors: string[];
}

/**
 * Default layout selectors for common UI frameworks
 */
const DEFAULT_LAYOUT_CONFIG: LayoutDetectionConfig = {
  headerSelectors: [
    // Ant Design
    '.ant-layout-header',
    // Element Plus
    '.el-header',
    '.el-menu--horizontal',
    // Arco Design
    '.arco-layout-header',
    // Generic
    'header',
    '[role="banner"]',
    '.header',
    '.top-bar',
    '.navbar',
    '.nav-header',
    '#header',
  ],
  sidebarSelectors: [
    // Ant Design
    '.ant-layout-sider',
    '.ant-menu:not(.ant-menu-horizontal)',
    // Element Plus
    '.el-aside',
    '.el-menu:not(.el-menu--horizontal)',
    // Arco Design
    '.arco-layout-sider',
    // Generic
    'aside',
    '[role="navigation"]:not(header *)',
    '.sidebar',
    '.side-menu',
    '.side-nav',
    '.left-menu',
    '#sidebar',
  ],
  contentSelectors: [
    // Ant Design
    '.ant-layout-content',
    // Element Plus
    '.el-main',
    // Arco Design
    '.arco-layout-content',
    // Generic
    'main',
    '[role="main"]',
    '.content',
    '.main-content',
    '.page-content',
    '.container:not(.ant-layout):not(.el-container)',
    '#content',
    '#main',
  ],
  footerSelectors: [
    // Ant Design
    '.ant-layout-footer',
    // Element Plus
    '.el-footer',
    // Arco Design
    '.arco-layout-footer',
    // Generic
    'footer',
    '[role="contentinfo"]',
    '.footer',
    '#footer',
  ],
  breadcrumbSelectors: [
    '.ant-breadcrumb',
    '.el-breadcrumb',
    '.arco-breadcrumb',
    '[aria-label="breadcrumb"]',
    '.breadcrumb',
    'nav[aria-label*="breadcrumb"]',
  ],
};

/**
 * Find the best matching element for a layout region
 */
function findBestElement(selectors: string[]): Element | null {
  for (const selector of selectors) {
    const elements = findVisibleElements(selector);
    if (elements.length > 0) {
      // Return the first visible element
      return elements[0];
    }
  }
  return null;
}

/**
 * Detect header region
 */
function detectHeader(config: LayoutDetectionConfig): LayoutRegion | null {
  const element = findBestElement(config.headerSelectors);
  if (!element) return null;
  
  // Verify it looks like a header (typically at top, full width)
  const box = getBoundingBox(element);
  if (box.y > 200 || box.width < window.innerWidth * 0.5) {
    return null;
  }
  
  return {
    type: 'header',
    selector: getUniqueSelector(element),
    boundingBox: box,
  };
}

/**
 * Detect sidebar region
 */
function detectSidebar(config: LayoutDetectionConfig): LayoutRegion | null {
  const element = findBestElement(config.sidebarSelectors);
  if (!element) return null;
  
  // Verify it looks like a sidebar (tall and narrow, on left or right)
  const box = getBoundingBox(element);
  const isNarrow = box.width < window.innerWidth * 0.4;
  const isTall = box.height > window.innerHeight * 0.5;
  
  if (!isNarrow || !isTall) {
    return null;
  }
  
  return {
    type: 'sidebar',
    selector: getUniqueSelector(element),
    boundingBox: box,
  };
}

/**
 * Detect content region
 */
function detectContent(config: LayoutDetectionConfig): LayoutRegion | null {
  const element = findBestElement(config.contentSelectors);
  if (!element) return null;
  
  return {
    type: 'content',
    selector: getUniqueSelector(element),
    boundingBox: getBoundingBox(element),
  };
}

/**
 * Detect footer region
 */
function detectFooter(config: LayoutDetectionConfig): LayoutRegion | null {
  const element = findBestElement(config.footerSelectors);
  if (!element) return null;
  
  // Verify it looks like a footer (typically at bottom)
  const box = getBoundingBox(element);
  const viewportHeight = window.innerHeight;
  
  // Footer should be near bottom or have fixed/sticky position
  if (box.y < viewportHeight * 0.5 && !isFixedOrSticky(element)) {
    return null;
  }
  
  return {
    type: 'footer',
    selector: getUniqueSelector(element),
    boundingBox: box,
  };
}

/**
 * Detect breadcrumb region
 */
function detectBreadcrumb(config: LayoutDetectionConfig): LayoutRegion | null {
  const element = findBestElement(config.breadcrumbSelectors);
  if (!element) return null;
  
  return {
    type: 'breadcrumb',
    selector: getUniqueSelector(element),
    boundingBox: getBoundingBox(element),
  };
}

/**
 * Analyze page layout
 */
export function analyzePageLayout(
  customConfig?: Partial<LayoutDetectionConfig>
): LayoutInfo {
  const config: LayoutDetectionConfig = {
    ...DEFAULT_LAYOUT_CONFIG,
    ...customConfig,
  };
  
  const regions: LayoutRegion[] = [];
  
  // Detect each region
  const header = detectHeader(config);
  const sidebar = detectSidebar(config);
  const content = detectContent(config);
  const footer = detectFooter(config);
  const breadcrumb = detectBreadcrumb(config);
  
  if (header) regions.push(header);
  if (sidebar) regions.push(sidebar);
  if (content) regions.push(content);
  if (footer) regions.push(footer);
  if (breadcrumb) regions.push(breadcrumb);
  
  // Calculate sidebar position
  let sidebarPosition: 'left' | 'right' | undefined;
  let sidebarWidth: number | undefined;
  
  if (sidebar) {
    sidebarWidth = sidebar.boundingBox.width;
    sidebarPosition = sidebar.boundingBox.x < window.innerWidth / 2 ? 'left' : 'right';
  }
  
  // Calculate header height
  const headerHeight = header?.boundingBox.height;
  
  return {
    hasHeader: header !== null,
    hasSidebar: sidebar !== null,
    hasFooter: footer !== null,
    sidebarPosition,
    sidebarWidth,
    headerHeight,
    regions,
  };
}

/**
 * Get layout type classification
 */
export function classifyLayout(layoutInfo: LayoutInfo): string {
  const { hasHeader, hasSidebar, hasFooter, sidebarPosition } = layoutInfo;
  
  if (hasHeader && hasSidebar && sidebarPosition === 'left') {
    return 'admin-layout'; // Classic admin layout
  }
  
  if (hasHeader && !hasSidebar) {
    return 'top-nav-layout'; // Top navigation layout
  }
  
  if (!hasHeader && hasSidebar) {
    return 'side-only-layout'; // Side navigation only
  }
  
  if (hasHeader && hasSidebar && hasFooter) {
    return 'full-layout'; // Full layout with all regions
  }
  
  return 'basic-layout'; // Basic layout
}

/**
 * Detect if page has multiple content areas (like cards/panels)
 */
export function detectContentAreas(contentRegion?: LayoutRegion): Element[] {
  if (!contentRegion) {
    return [];
  }
  
  const container = document.querySelector(contentRegion.selector);
  if (!container) {
    return [];
  }
  
  // Find cards or panels within content
  const areas = container.querySelectorAll(
    '.ant-card, .el-card, .arco-card, ' +
    '.ant-collapse, .el-collapse, .arco-collapse, ' +
    '.panel, .section'
  );
  
  return Array.from(areas).filter(el => isElementVisible(el));
}

/**
 * Get recommended layout component for code generation
 */
export function getRecommendedLayoutComponent(layoutInfo: LayoutInfo): string {
  const layoutType = classifyLayout(layoutInfo);
  
  switch (layoutType) {
    case 'admin-layout':
      return 'ProLayout'; // Ant Design Pro Layout
    case 'top-nav-layout':
      return 'BasicLayout';
    case 'side-only-layout':
      return 'SiderLayout';
    case 'full-layout':
      return 'FullLayout';
    default:
      return 'Layout';
  }
}
