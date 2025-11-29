/**
 * Component Repository - CRUD operations for recognized components
 */

import { db, generateId } from './db';
import type { RecognizedComponent, ComponentType } from '../types/component';

/**
 * Component with page reference for storage
 */
export interface StoredComponent extends RecognizedComponent {
  pageId: string;
}

/**
 * Create a new component
 */
export async function createComponent(pageId: string, component: Omit<RecognizedComponent, 'id'>): Promise<StoredComponent> {
  const stored: StoredComponent = {
    ...component,
    id: generateId(),
    pageId,
  };
  
  await db.components.add(stored);
  return stored;
}

/**
 * Get a component by ID
 */
export async function getComponent(id: string): Promise<StoredComponent | undefined> {
  return db.components.get(id);
}

/**
 * Update a component
 */
export async function updateComponent(id: string, updates: Partial<RecognizedComponent>): Promise<StoredComponent | undefined> {
  const component = await db.components.get(id);
  if (!component) {
    return undefined;
  }
  
  const updated: StoredComponent = {
    ...component,
    ...updates,
  };
  
  await db.components.put(updated);
  return updated;
}

/**
 * Delete a component
 */
export async function deleteComponent(id: string): Promise<boolean> {
  try {
    await db.components.delete(id);
    return true;
  } catch (error) {
    console.error('[ComponentRepository] Failed to delete component:', error);
    return false;
  }
}

/**
 * Get all components for a page
 */
export async function getComponentsByPage(pageId: string): Promise<StoredComponent[]> {
  return db.components.where('pageId').equals(pageId).toArray();
}

/**
 * Get components by type for a page
 */
export async function getComponentsByType(pageId: string, type: ComponentType): Promise<StoredComponent[]> {
  return db.components
    .where('pageId')
    .equals(pageId)
    .filter(c => c.type === type)
    .toArray();
}

/**
 * Bulk create components for a page
 */
export async function createComponents(pageId: string, components: Array<Omit<RecognizedComponent, 'id'>>): Promise<StoredComponent[]> {
  const stored: StoredComponent[] = components.map(c => ({
    ...c,
    id: generateId(),
    pageId,
  }));
  
  await db.components.bulkAdd(stored);
  return stored;
}

/**
 * Delete all components for a page
 */
export async function deleteComponentsByPage(pageId: string): Promise<number> {
  return db.components.where('pageId').equals(pageId).delete();
}

/**
 * Get component count by type for a page
 */
export async function getComponentCountByType(pageId: string): Promise<Record<ComponentType, number>> {
  const components = await getComponentsByPage(pageId);
  
  const counts: Record<string, number> = {};
  
  for (const component of components) {
    counts[component.type] = (counts[component.type] || 0) + 1;
  }
  
  return counts as Record<ComponentType, number>;
}

/**
 * Get all components for a session (across all pages)
 */
export async function getComponentsBySession(sessionId: string): Promise<StoredComponent[]> {
  // First get all pages for the session
  const pages = await db.pages.where('sessionId').equals(sessionId).toArray();
  const pageIds = pages.map(p => p.id);
  
  // Then get all components for these pages
  return db.components.where('pageId').anyOf(pageIds).toArray();
}

/**
 * Get total component count for a session
 */
export async function getComponentCountBySession(sessionId: string): Promise<number> {
  const components = await getComponentsBySession(sessionId);
  return components.length;
}
