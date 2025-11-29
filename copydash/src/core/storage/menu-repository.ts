/**
 * Menu Repository - CRUD operations for menu structures
 */

import { db, generateId } from './db';
import type { Menu, MenuItem } from '../types/menu';

/**
 * Create a new menu
 */
export async function createMenu(menu: Omit<Menu, 'id'>): Promise<Menu> {
  const newMenu: Menu = {
    ...menu,
    id: generateId(),
  };
  
  await db.menus.add(newMenu);
  return newMenu;
}

/**
 * Get a menu by ID
 */
export async function getMenu(id: string): Promise<Menu | undefined> {
  return db.menus.get(id);
}

/**
 * Get menu by session ID
 */
export async function getMenuBySession(sessionId: string): Promise<Menu | undefined> {
  return db.menus.where('sessionId').equals(sessionId).first();
}

/**
 * Update a menu
 */
export async function updateMenu(id: string, updates: Partial<Menu>): Promise<Menu | undefined> {
  const menu = await db.menus.get(id);
  if (!menu) {
    return undefined;
  }
  
  const updated: Menu = {
    ...menu,
    ...updates,
  };
  
  await db.menus.put(updated);
  return updated;
}

/**
 * Delete a menu
 */
export async function deleteMenu(id: string): Promise<boolean> {
  try {
    await db.menus.delete(id);
    return true;
  } catch (error) {
    console.error('[MenuRepository] Failed to delete menu:', error);
    return false;
  }
}

/**
 * Delete menu by session
 */
export async function deleteMenuBySession(sessionId: string): Promise<boolean> {
  try {
    await db.menus.where('sessionId').equals(sessionId).delete();
    return true;
  } catch (error) {
    console.error('[MenuRepository] Failed to delete menu by session:', error);
    return false;
  }
}

/**
 * Save or update menu for a session
 */
export async function saveMenuForSession(sessionId: string, menuData: Omit<Menu, 'id' | 'sessionId'>): Promise<Menu> {
  // Check if menu exists for session
  const existing = await getMenuBySession(sessionId);
  
  if (existing) {
    // Update existing menu
    const updated = await updateMenu(existing.id, menuData);
    return updated!;
  } else {
    // Create new menu
    return createMenu({
      ...menuData,
      sessionId,
    });
  }
}

/**
 * Get all menu items as a flat list
 */
export function flattenMenuItems(items: MenuItem[]): MenuItem[] {
  const result: MenuItem[] = [];
  
  function traverse(menuItems: MenuItem[]) {
    for (const item of menuItems) {
      result.push(item);
      if (item.children && item.children.length > 0) {
        traverse(item.children);
      }
    }
  }
  
  traverse(items);
  return result;
}

/**
 * Find a menu item by ID
 */
export function findMenuItem(items: MenuItem[], id: string): MenuItem | undefined {
  for (const item of items) {
    if (item.id === id) {
      return item;
    }
    if (item.children && item.children.length > 0) {
      const found = findMenuItem(item.children, id);
      if (found) {
        return found;
      }
    }
  }
  return undefined;
}

/**
 * Get navigable menu items (items with paths)
 */
export function getNavigableItems(items: MenuItem[]): MenuItem[] {
  return flattenMenuItems(items).filter(item => item.path);
}

/**
 * Calculate menu statistics
 */
export function getMenuStats(menu: Menu): {
  totalItems: number;
  navigableItems: number;
  maxDepth: number;
} {
  const flat = flattenMenuItems(menu.items);
  const navigable = flat.filter(item => item.path);
  
  // Calculate max depth
  function calcMaxDepth(items: MenuItem[], currentDepth: number = 0): number {
    let max = currentDepth;
    for (const item of items) {
      if (item.children && item.children.length > 0) {
        max = Math.max(max, calcMaxDepth(item.children, currentDepth + 1));
      }
    }
    return max;
  }
  
  return {
    totalItems: flat.length,
    navigableItems: navigable.length,
    maxDepth: menu.maxDepth ?? calcMaxDepth(menu.items),
  };
}
