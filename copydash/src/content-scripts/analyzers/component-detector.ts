/**
 * Component Detector - Detect and recognize UI components using heuristic rules
 */

import type { 
  RecognizedComponent, 
  ComponentType,
} from '@core/types/component';
import { 
  getBoundingBox, 
  getUniqueSelector,
  getClassList,
  isElementVisible,
} from '@core/utils/dom-utils';
import { getContentContainer } from './dom-analyzer';

/**
 * Generate a unique component ID
 */
function generateComponentId(): string {
  return `comp-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Detect component type from CSS classes
 */
export function detectComponentType(element: Element): ComponentType {
  const classes = getClassList(element);
  
  // Check Ant Design classes
  for (const cls of classes) {
    if (cls.startsWith('ant-table')) return 'table';
    if (cls.startsWith('ant-form') && !cls.includes('item')) return 'form';
    if (cls.startsWith('ant-btn')) return 'button';
    if (cls.startsWith('ant-modal')) return 'modal';
    if (cls.startsWith('ant-card')) return 'card';
    if (cls.startsWith('ant-tabs')) return 'tabs';
    if (cls.startsWith('ant-menu')) return 'menu';
    if (cls.startsWith('ant-breadcrumb')) return 'breadcrumb';
    if (cls.startsWith('ant-pagination')) return 'pagination';
    if (cls.startsWith('ant-input')) return 'input';
    if (cls.startsWith('ant-select')) return 'select';
    if (cls.startsWith('ant-checkbox')) return 'checkbox';
    if (cls.startsWith('ant-radio')) return 'radio';
    if (cls.startsWith('ant-switch')) return 'switch';
    if (cls.startsWith('ant-picker')) return 'datepicker';
    if (cls.startsWith('ant-upload')) return 'upload';
    if (cls.startsWith('ant-tree') && !cls.includes('select')) return 'tree';
    if (cls.startsWith('ant-transfer')) return 'transfer';
  }
  
  // Check Element Plus classes
  for (const cls of classes) {
    if (cls.startsWith('el-table')) return 'table';
    if (cls.startsWith('el-form') && !cls.includes('item')) return 'form';
    if (cls.startsWith('el-button')) return 'button';
    if (cls.startsWith('el-dialog')) return 'modal';
    if (cls.startsWith('el-card')) return 'card';
    if (cls.startsWith('el-tabs')) return 'tabs';
    if (cls.startsWith('el-menu')) return 'menu';
    if (cls.startsWith('el-breadcrumb')) return 'breadcrumb';
    if (cls.startsWith('el-pagination')) return 'pagination';
    if (cls.startsWith('el-input')) return 'input';
    if (cls.startsWith('el-select')) return 'select';
    if (cls.startsWith('el-checkbox')) return 'checkbox';
    if (cls.startsWith('el-radio')) return 'radio';
    if (cls.startsWith('el-switch')) return 'switch';
    if (cls.startsWith('el-date-picker')) return 'datepicker';
    if (cls.startsWith('el-upload')) return 'upload';
    if (cls.startsWith('el-tree')) return 'tree';
    if (cls.startsWith('el-transfer')) return 'transfer';
  }
  
  // Check Arco Design classes
  for (const cls of classes) {
    if (cls.startsWith('arco-table')) return 'table';
    if (cls.startsWith('arco-form') && !cls.includes('item')) return 'form';
    if (cls.startsWith('arco-btn')) return 'button';
    if (cls.startsWith('arco-modal')) return 'modal';
    if (cls.startsWith('arco-card')) return 'card';
    if (cls.startsWith('arco-tabs')) return 'tabs';
    if (cls.startsWith('arco-menu')) return 'menu';
  }
  
  // Check by tag name
  const tagName = element.tagName.toLowerCase();
  if (tagName === 'table') return 'table';
  if (tagName === 'form') return 'form';
  if (tagName === 'button') return 'button';
  if (tagName === 'input') return 'input';
  if (tagName === 'select') return 'select';
  if (tagName === 'textarea') return 'input';
  
  // Check by role attribute
  const role = element.getAttribute('role');
  if (role === 'table' || role === 'grid') return 'table';
  if (role === 'form') return 'form';
  if (role === 'button') return 'button';
  if (role === 'dialog') return 'modal';
  if (role === 'tablist') return 'tabs';
  if (role === 'menu' || role === 'navigation') return 'menu';
  
  return 'unknown';
}

/**
 * Calculate confidence score for component detection
 */
function calculateConfidence(element: Element, type: ComponentType): number {
  if (type === 'unknown') return 0.1;
  
  const classes = getClassList(element);
  let confidence = 0.5;
  
  // Higher confidence for explicit framework classes
  const hasAntd = classes.some(c => c.startsWith('ant-'));
  const hasElement = classes.some(c => c.startsWith('el-'));
  const hasArco = classes.some(c => c.startsWith('arco-'));
  
  if (hasAntd || hasElement || hasArco) {
    confidence = 0.9;
  }
  
  // Check for ARIA attributes
  if (element.getAttribute('role')) {
    confidence += 0.1;
  }
  
  // Check for data attributes
  if (element.hasAttribute('data-testid') || element.hasAttribute('data-cy')) {
    confidence += 0.05;
  }
  
  return Math.min(confidence, 1);
}

/**
 * Generate component name from element
 */
function generateComponentName(element: Element, type: ComponentType, index: number): string {
  // Try to get a meaningful name from attributes
  const testId = element.getAttribute('data-testid');
  if (testId) {
    return toPascalCase(testId);
  }
  
  const id = element.id;
  if (id) {
    return toPascalCase(id);
  }
  
  // Try to get name from aria-label
  const ariaLabel = element.getAttribute('aria-label');
  if (ariaLabel) {
    return toPascalCase(ariaLabel);
  }
  
  // Try to get name from heading inside component
  const heading = element.querySelector('h1, h2, h3, h4, .ant-card-head-title, .el-card__header');
  if (heading && heading.textContent) {
    const text = heading.textContent.trim().substring(0, 20);
    if (text) {
      return toPascalCase(text);
    }
  }
  
  // Fallback to type + index
  return `${toPascalCase(type)}${index + 1}`;
}

/**
 * Convert string to PascalCase
 */
function toPascalCase(str: string): string {
  return str
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}

/**
 * Component selectors for detection
 */
const COMPONENT_SELECTORS: Record<ComponentType, string[]> = {
  table: ['.ant-table', '.el-table', '.arco-table', 'table[role="grid"]', '.data-table'],
  form: ['.ant-form', '.el-form', '.arco-form', 'form'],
  button: ['.ant-btn', '.el-button', '.arco-btn', 'button:not([class*="close"])'],
  modal: ['.ant-modal', '.el-dialog', '.arco-modal', '[role="dialog"]'],
  card: ['.ant-card', '.el-card', '.arco-card'],
  tabs: ['.ant-tabs', '.el-tabs', '.arco-tabs', '[role="tablist"]'],
  menu: [], // Handled separately by menu analyzer
  breadcrumb: ['.ant-breadcrumb', '.el-breadcrumb', '.arco-breadcrumb'],
  pagination: ['.ant-pagination', '.el-pagination', '.arco-pagination'],
  input: ['.ant-input:not(.ant-input-affix-wrapper .ant-input)', '.el-input', '.arco-input'],
  select: ['.ant-select', '.el-select', '.arco-select'],
  checkbox: ['.ant-checkbox', '.el-checkbox', '.arco-checkbox'],
  radio: ['.ant-radio', '.el-radio', '.arco-radio'],
  switch: ['.ant-switch', '.el-switch', '.arco-switch'],
  datepicker: ['.ant-picker', '.el-date-picker', '.arco-picker'],
  upload: ['.ant-upload', '.el-upload', '.arco-upload'],
  tree: ['.ant-tree:not(.ant-tree-select)', '.el-tree', '.arco-tree'],
  transfer: ['.ant-transfer', '.el-transfer', '.arco-transfer'],
  unknown: [],
};

/**
 * Detect all components in a container
 */
export function detectComponents(container: Element = document.body): RecognizedComponent[] {
  const components: RecognizedComponent[] = [];
  const processedElements = new Set<Element>();
  
  // Define priority order for component types
  const typePriority: ComponentType[] = [
    'table',
    'form', 
    'modal',
    'card',
    'tabs',
    'tree',
    'transfer',
    'upload',
    'pagination',
    'breadcrumb',
    'select',
    'datepicker',
    'input',
    'checkbox',
    'radio',
    'switch',
    'button',
  ];
  
  // Detect components by type priority
  for (const type of typePriority) {
    const selectors = COMPONENT_SELECTORS[type];
    if (!selectors || selectors.length === 0) continue;
    
    const selectorString = selectors.join(', ');
    const elements = container.querySelectorAll(selectorString);
    
    for (const element of elements) {
      // Skip if already processed or not visible
      if (processedElements.has(element) || !isElementVisible(element)) {
        continue;
      }
      
      // Skip if inside another component of the same type
      const parent = element.parentElement;
      if (parent && processedElements.has(parent)) {
        continue;
      }
      
      // Create component
      const component = createComponent(element, type, components.length);
      components.push(component);
      processedElements.add(element);
    }
  }
  
  return components;
}

/**
 * Create a recognized component from an element
 */
function createComponent(
  element: Element, 
  type: ComponentType, 
  index: number
): RecognizedComponent {
  return {
    id: generateComponentId(),
    type,
    name: generateComponentName(element, type, index),
    config: {}, // Config will be filled by specific analyzers
    boundingBox: getBoundingBox(element),
    cssClasses: getClassList(element),
    sourceSelector: getUniqueSelector(element),
    confidence: calculateConfidence(element, type),
  };
}

/**
 * Analyze a page and return all detected components
 */
export function analyzePageComponents(): RecognizedComponent[] {
  const contentContainer = getContentContainer();
  return detectComponents(contentContainer);
}
