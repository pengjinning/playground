/**
 * Interaction Controller - detects safe interactive targets (tabs / toggles / whitelisted buttons)
 * and provides helpers to trigger them during traversal.
 */

import { getUniqueSelector, getVisibleText, isElementVisible } from '@core/utils/dom-utils';
import type { InteractionRunResult, InteractionTarget, InteractionType } from '@core/types/interaction';
import { waitForDomStability } from './load-detector';

const TARGET_ATTR = 'data-admin-clone-interaction-id';
const MAX_TARGETS_DEFAULT = 8;
const DANGEROUS_KEYWORDS = ['删', '刪', '删除', '刪除', 'remove', '移除', '删除', '解散', '终止', '停止', 'stop', '禁用', 'disable', '关闭', '關閉', 'close', '退出', 'log out', 'logout', '作废', '废弃', '废除'];

interface InternalTarget extends InteractionTarget {
  originalSelector: string;
}

const targetCache = new Map<string, InternalTarget>();

function clearExistingMarkers(): void {
  document.querySelectorAll(`[${TARGET_ATTR}]`).forEach(el => el.removeAttribute(TARGET_ATTR));
  targetCache.clear();
}

function isDangerousLabel(label: string): boolean {
  const lower = label.toLowerCase();
  return DANGEROUS_KEYWORDS.some(keyword => lower.includes(keyword.toLowerCase()));
}

function assignTarget(
  element: Element,
  type: InteractionType,
  options: Omit<InteractionTarget, 'id' | 'type' | 'selector' | 'order'> & { order: number }
): InteractionTarget | null {
  if (!isElementVisible(element)) {
    return null;
  }
  const label = options.label?.trim() || getVisibleText(element) || '未命名交互';
  if (type === 'button' && isDangerousLabel(label)) {
    return null;
  }
  const id = `interaction-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  (element as HTMLElement).setAttribute(TARGET_ATTR, id);
  const originalSelector = getUniqueSelector(element);
  const selector = `[${TARGET_ATTR}="${id}"]`;
  const target: InteractionTarget = {
    id,
    type,
    label,
    group: options.group,
    groupLabel: options.groupLabel,
    description: options.description,
    selector,
    order: options.order,
    source: options.source,
    attributes: options.attributes,
  };
  targetCache.set(id, { ...target, originalSelector });
  return target;
}

function findTabContainers(): Element[] {
  const selectors = [
    '.ant-tabs',
    '.ant-pro-card-tabs',
    '.el-tabs',
    '.arco-tabs',
    '[role="tablist"]',
  ];
  const containers: Element[] = [];
  selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(container => {
      if (isElementVisible(container) && !containers.includes(container)) {
        containers.push(container);
      }
    });
  });
  return containers;
}

function collectTabs(limit: number, startOrder: number): InteractionTarget[] {
  const results: InteractionTarget[] = [];
  let order = startOrder;
  for (const container of findTabContainers()) {
    const tabItems = container.querySelectorAll(
      '.ant-tabs-tab, .ant-tabs-tab-btn, .el-tabs__item, .arco-tabs-item, [role="tab"]'
    );
    const group = getUniqueSelector(container);
    const groupLabel = container.getAttribute('aria-label') || 'Tabs';
    tabItems.forEach(tab => {
      if (startOrder + results.length >= limit) {
        return;
      }
      if (!tab || !isElementVisible(tab)) {
        return;
      }
      const label = getVisibleText(tab) || 'Tab';
      if (!label || label.length === 0) {
        return;
      }
      const target = assignTarget(tab, 'tab', {
        label,
        group,
        groupLabel,
        description: '自动切换标签页视图',
        order: order++,
        source: 'tabs',
      });
      if (target) {
        results.push(target);
      }
    });
    if (startOrder + results.length >= limit) {
      break;
    }
  }
  return results;
}

const BUTTON_ATTRIBUTE_SELECTORS = [
  '[data-admin-clone-trigger]',
  '[data-auto-trigger]',
  '[data-clone-trigger]'
];

const TOGGLE_SELECTORS = [
  '.ant-segmented-item',
  '.ant-radio-button-wrapper',
  '.ant-btn-group > .ant-btn',
  '.el-radio-button',
];

function getElementAttributes(element: Element): Record<string, string> | undefined {
  if (!(element instanceof HTMLElement) || !element.dataset) {
    return undefined;
  }
  const entries = Object.entries(element.dataset).filter(([, value]) => value !== undefined) as Array<[string, string]>;
  if (entries.length === 0) {
    return undefined;
  }
  return Object.fromEntries(entries);
}

function collectButtons(limit: number, startOrder: number): InteractionTarget[] {
  const results: InteractionTarget[] = [];
  let order = startOrder;
  const addElement = (element: Element, source: string) => {
    if (startOrder + results.length >= limit) {
      return;
    }
    const target = assignTarget(element, 'button', {
      label: getVisibleText(element) || 'Button',
      group: undefined,
      groupLabel: undefined,
      description: '自动触发按钮/开关后的页面',
      order: order++,
      source,
      attributes: getElementAttributes(element),
    });
    if (target) {
      results.push(target);
    }
  };
  BUTTON_ATTRIBUTE_SELECTORS.forEach(selector => {
    document.querySelectorAll(selector).forEach(element => {
      if (startOrder + results.length >= limit) {
        return;
      }
      addElement(element, 'annotation');
    });
  });
  TOGGLE_SELECTORS.forEach(selector => {
    document.querySelectorAll(selector).forEach(element => {
      if (startOrder + results.length >= limit) {
        return;
      }
      addElement(element, 'toggle');
    });
  });
  return results;
}

export function collectInteractionTargets(limit: number = MAX_TARGETS_DEFAULT): InteractionTarget[] {
  clearExistingMarkers();
  const results: InteractionTarget[] = [];
  const tabTargets = collectTabs(limit, 0);
  results.push(...tabTargets);
  if (results.length < limit) {
    const buttonTargets = collectButtons(limit, results.length);
    results.push(...buttonTargets);
  }
  return results;
}

function findElementForTarget(targetId: string): Element | null {
  const cached = targetCache.get(targetId);
  if (!cached) {
    return null;
  }
  const selectorMatch = document.querySelector(cached.selector);
  if (selectorMatch) {
    return selectorMatch;
  }
  const original = document.querySelector(cached.originalSelector);
  if (original) {
    (original as HTMLElement).setAttribute(TARGET_ATTR, targetId);
    return original;
  }
  return null;
}

export async function runInteractionTarget(targetId: string): Promise<InteractionRunResult> {
  let element = findElementForTarget(targetId);
  if (!element) {
    return {
      success: false,
      targetId,
      error: '无法找到交互元素',
    };
  }
  try {
    if (element instanceof HTMLElement) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    await new Promise(resolve => setTimeout(resolve, 150));
    (element as HTMLElement).click();
    await waitForDomStability({ stabilityDelay: 400, timeout: 6000 });
    return {
      success: true,
      targetId,
    };
  } catch (error) {
    return {
      success: false,
      targetId,
      error: error instanceof Error ? error.message : '交互触发失败',
    };
  }
}

export function resetInteractionCache(): void {
  clearExistingMarkers();
}
