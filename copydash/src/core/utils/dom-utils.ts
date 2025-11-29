/**
 * DOM Utility Functions - Helpers for DOM manipulation and analysis
 */

import type { BoundingBox } from '../types/component';

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

/**
 * Get the bounding box of an element
 */
export function getBoundingBox(element: Element): BoundingBox {
  const rect = element.getBoundingClientRect();
  return {
    x: rect.x + window.scrollX,
    y: rect.y + window.scrollY,
    width: rect.width,
    height: rect.height,
  };
}

/**
 * Get a unique CSS selector for an element
 */
export function getUniqueSelector(element: Element): string {
  // Try ID first
  if (element.id) {
    return `#${element.id}`;
  }
  
  // Build path from element to root
  const path: string[] = [];
  let current: Element | null = element;
  
  while (current && current !== document.body && current !== document.documentElement) {
    let selector = current.tagName.toLowerCase();
    
    // Add classes
    if (current.className && typeof current.className === 'string') {
      const classes = current.className.trim().split(/\s+/).filter(c => c && !c.startsWith('_'));
      if (classes.length > 0) {
        selector += '.' + classes.slice(0, 2).join('.');
      }
    }
    
    // Add nth-child if needed for uniqueness
    const parent: Element | null = current.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter(
        (child) => child.tagName === current!.tagName
      );
      if (siblings.length > 1) {
        const index = siblings.indexOf(current) + 1;
        selector += `:nth-child(${index})`;
      }
    }
    
    path.unshift(selector);
    current = parent;
    
    // Limit path depth
    if (path.length >= 5) {
      break;
    }
  }
  
  return path.join(' > ');
}

/**
 * Alias for getUniqueSelector
 */
export const generateSelector = getUniqueSelector;

/**
 * Get all CSS classes from an element
 */
export function getClassList(element: Element): string[] {
  if (!element.className || typeof element.className !== 'string') {
    return [];
  }
  return element.className.trim().split(/\s+/).filter(c => c);
}

/**
 * Check if element has any of the specified class prefixes
 */
export function hasClassPrefix(element: Element, prefixes: string[]): string | null {
  const classes = getClassList(element);
  for (const cls of classes) {
    for (const prefix of prefixes) {
      if (cls.startsWith(prefix)) {
        return cls;
      }
    }
  }
  return null;
}

/**
 * Find the closest ancestor with any of the specified class prefixes
 */
export function findAncestorWithClassPrefix(element: Element, prefixes: string[]): Element | null {
  let current: Element | null = element;
  while (current) {
    if (hasClassPrefix(current, prefixes)) {
      return current;
    }
    current = current.parentElement;
  }
  return null;
}

/**
 * Get visible text content from an element
 */
export function getVisibleText(element: Element): string {
  const text = element.textContent?.trim() || '';
  return text.substring(0, 100); // Limit length
}

/**
 * Check if an element is visible
 */
export function isElementVisible(element: Element): boolean {
  const style = window.getComputedStyle(element);
  return (
    style.display !== 'none' &&
    style.visibility !== 'hidden' &&
    style.opacity !== '0' &&
    element.getBoundingClientRect().width > 0 &&
    element.getBoundingClientRect().height > 0
  );
}

/**
 * Find all elements matching a selector that are visible
 */
export function findVisibleElements(selector: string, root: Element | Document = document): Element[] {
  const elements = Array.from(root.querySelectorAll(selector));
  return elements.filter(isElementVisible);
}

/**
 * Get data attributes from an element
 */
export function getDataAttributes(element: Element): Record<string, string> {
  const data: Record<string, string> = {};
  const htmlElement = element as HTMLElement;
  
  if (htmlElement.dataset) {
    for (const [key, value] of Object.entries(htmlElement.dataset)) {
      if (value !== undefined) {
        data[key] = value;
      }
    }
  }
  
  return data;
}

/**
 * Get form field value
 */
export function getFieldValue(element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string | string[] | boolean {
  if (element instanceof HTMLInputElement) {
    if (element.type === 'checkbox' || element.type === 'radio') {
      return element.checked;
    }
    return element.value;
  }
  
  if (element instanceof HTMLSelectElement) {
    if (element.multiple) {
      return Array.from(element.selectedOptions).map(opt => opt.value);
    }
    return element.value;
  }
  
  return element.value;
}

/**
 * Wait for DOM to be stable (no mutations for specified time)
 */
export function waitForDomStable(timeout = 500): Promise<void> {
  return new Promise((resolve) => {
    let timer: ReturnType<typeof setTimeout>;
    
    const observer = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        observer.disconnect();
        resolve();
      }, timeout);
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
    });
    
    // Initial timer in case no mutations occur
    timer = setTimeout(() => {
      observer.disconnect();
      resolve();
    }, timeout);
  });
}

/**
 * Find element by text content
 */
export function findElementByText(text: string, selector = '*'): Element | null {
  const elements = document.querySelectorAll(selector);
  for (const el of elements) {
    if (el.textContent?.includes(text)) {
      return el;
    }
  }
  return null;
}

/**
 * Get element's XPath
 */
export function getXPath(element: Element): string {
  const paths: string[] = [];
  let current: Element | null = element;
  
  while (current && current.nodeType === Node.ELEMENT_NODE) {
    let index = 1;
    let sibling: Element | null = current.previousElementSibling;
    
    while (sibling) {
      if (sibling.tagName === current.tagName) {
        index++;
      }
      sibling = sibling.previousElementSibling;
    }
    
    const tagName = current.tagName.toLowerCase();
    const pathIndex = `[${index}]`;
    paths.unshift(`${tagName}${pathIndex}`);
    
    current = current.parentElement;
  }
  
  return '/' + paths.join('/');
}
