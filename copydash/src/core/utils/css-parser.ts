/**
 * CSS Parser Utilities - Helpers for parsing and analyzing CSS
 */

/**
 * Parsed CSS rule
 */
export interface ParsedCSSRule {
  selector: string;
  properties: Record<string, string>;
}

/**
 * Extract CSS properties from an element's computed style
 */
export function getComputedStyleProperties(
  element: Element, 
  properties: string[]
): Record<string, string> {
  const style = window.getComputedStyle(element);
  const result: Record<string, string> = {};
  
  for (const prop of properties) {
    result[prop] = style.getPropertyValue(prop);
  }
  
  return result;
}

/**
 * Get layout-related CSS properties
 */
export function getLayoutProperties(element: Element): Record<string, string> {
  return getComputedStyleProperties(element, [
    'display',
    'position',
    'flex-direction',
    'justify-content',
    'align-items',
    'grid-template-columns',
    'grid-template-rows',
    'width',
    'height',
    'margin',
    'padding',
    'overflow',
  ]);
}

/**
 * Get typography CSS properties
 */
export function getTypographyProperties(element: Element): Record<string, string> {
  return getComputedStyleProperties(element, [
    'font-family',
    'font-size',
    'font-weight',
    'line-height',
    'color',
    'text-align',
  ]);
}

/**
 * Parse inline style string
 */
export function parseInlineStyle(styleString: string): Record<string, string> {
  const result: Record<string, string> = {};
  
  if (!styleString) return result;
  
  const declarations = styleString.split(';');
  for (const decl of declarations) {
    const [property, value] = decl.split(':').map(s => s.trim());
    if (property && value) {
      result[property] = value;
    }
  }
  
  return result;
}

/**
 * Check if element uses flexbox layout
 */
export function isFlexContainer(element: Element): boolean {
  const display = window.getComputedStyle(element).display;
  return display === 'flex' || display === 'inline-flex';
}

/**
 * Check if element uses grid layout
 */
export function isGridContainer(element: Element): boolean {
  const display = window.getComputedStyle(element).display;
  return display === 'grid' || display === 'inline-grid';
}

/**
 * Detect layout type of an element
 */
export function detectLayoutType(element: Element): 'flex' | 'grid' | 'block' | 'inline' | 'other' {
  const display = window.getComputedStyle(element).display;
  
  if (display === 'flex' || display === 'inline-flex') return 'flex';
  if (display === 'grid' || display === 'inline-grid') return 'grid';
  if (display === 'block') return 'block';
  if (display === 'inline' || display === 'inline-block') return 'inline';
  
  return 'other';
}

/**
 * Get color value in hex format
 */
export function rgbToHex(rgb: string): string {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return rgb;
  
  const r = parseInt(match[1], 10);
  const g = parseInt(match[2], 10);
  const b = parseInt(match[3], 10);
  
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

/**
 * Extract CSS class patterns that match component libraries
 */
export function extractComponentClasses(element: Element): {
  antd: string[];
  element: string[];
  arco: string[];
  other: string[];
} {
  const classes = Array.from(element.classList);
  
  return {
    antd: classes.filter(c => c.startsWith('ant-')),
    element: classes.filter(c => c.startsWith('el-')),
    arco: classes.filter(c => c.startsWith('arco-')),
    other: classes.filter(c => !c.startsWith('ant-') && !c.startsWith('el-') && !c.startsWith('arco-')),
  };
}

/**
 * Get responsive breakpoint based on width
 */
export function getBreakpoint(width: number): 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' {
  if (width < 576) return 'xs';
  if (width < 768) return 'sm';
  if (width < 992) return 'md';
  if (width < 1200) return 'lg';
  if (width < 1600) return 'xl';
  return 'xxl';
}

/**
 * Parse CSS selector to extract tag, class, and id
 */
export function parseSelectorParts(selector: string): {
  tag?: string;
  id?: string;
  classes: string[];
  attributes: Array<{ name: string; value?: string }>;
} {
  const result: {
    tag?: string;
    id?: string;
    classes: string[];
    attributes: Array<{ name: string; value?: string }>;
  } = {
    classes: [],
    attributes: [],
  };
  
  // Extract tag
  const tagMatch = selector.match(/^([a-zA-Z][a-zA-Z0-9]*)/);
  if (tagMatch) {
    result.tag = tagMatch[1];
  }
  
  // Extract ID
  const idMatch = selector.match(/#([a-zA-Z][a-zA-Z0-9_-]*)/);
  if (idMatch) {
    result.id = idMatch[1];
  }
  
  // Extract classes
  const classMatches = selector.match(/\.([a-zA-Z][a-zA-Z0-9_-]*)/g);
  if (classMatches) {
    result.classes = classMatches.map(c => c.substring(1));
  }
  
  // Extract attributes
  const attrMatches = selector.match(/\[([^\]]+)\]/g);
  if (attrMatches) {
    for (const attr of attrMatches) {
      const parts = attr.slice(1, -1).split('=');
      result.attributes.push({
        name: parts[0],
        value: parts[1]?.replace(/['"]/g, ''),
      });
    }
  }
  
  return result;
}

/**
 * Check if element has fixed or sticky position
 */
export function isFixedOrSticky(element: Element): boolean {
  const position = window.getComputedStyle(element).position;
  return position === 'fixed' || position === 'sticky';
}

/**
 * Get z-index of element
 */
export function getZIndex(element: Element): number {
  const zIndex = window.getComputedStyle(element).zIndex;
  return zIndex === 'auto' ? 0 : parseInt(zIndex, 10);
}
