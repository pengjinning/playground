/**
 * State Storage - Persist popup state across open/close cycles
 * Uses chrome.storage.session for temporary session data
 */

import type { Page } from '@core/types/analysis';
import type { Menu } from '@core/types/menu';
import type { GeneratedCode } from '@core/types/project';
import type { TraversalProgress, TraversalStatus } from '@content-scripts/traverser/page-traverser';

// Storage keys
const STORAGE_KEYS = {
  ANALYSIS_STATE: 'popup_analysis_state',
  MENU_STATE: 'popup_menu_state',
  TRAVERSAL_STATE: 'popup_traversal_state',
  ACTIVE_TAB: 'popup_active_tab',
} as const;

// Analysis state type for storage
export interface StoredAnalysisState {
  status: 'idle' | 'analyzing' | 'generating' | 'done' | 'error';
  page: Page | null;
  generatedCodes: GeneratedCode[];
  error: string | null;
  progress: number;
  timestamp: number;
}

// Menu state type for storage
export interface StoredMenuState {
  status: 'idle' | 'analyzing' | 'done' | 'error';
  menu: Menu | null;
  error: string | null;
  warning: string | null;
  fallback: boolean;
  timestamp: number;
}

// Traversal state type for storage
export interface StoredTraversalState {
  status: TraversalStatus;
  traversalId: string | null;
  progress: TraversalProgress | null;
  analyzedPages: Page[];
  error: string | null;
  timestamp: number;
}

/**
 * Save analysis state
 */
export async function saveAnalysisState(state: Omit<StoredAnalysisState, 'timestamp'>): Promise<void> {
  try {
    const data: StoredAnalysisState = {
      ...state,
      timestamp: Date.now(),
    };
    await chrome.storage.session.set({ [STORAGE_KEYS.ANALYSIS_STATE]: data });
  } catch (error) {
    console.error('[StateStorage] Failed to save analysis state:', error);
  }
}

/**
 * Load analysis state
 */
export async function loadAnalysisState(): Promise<StoredAnalysisState | null> {
  try {
    const result = await chrome.storage.session.get(STORAGE_KEYS.ANALYSIS_STATE);
    const state = result[STORAGE_KEYS.ANALYSIS_STATE] as StoredAnalysisState | undefined;
    
    // Check if state is stale (older than 1 hour)
    if (state && Date.now() - state.timestamp > 60 * 60 * 1000) {
      await clearAnalysisState();
      return null;
    }
    
    return state || null;
  } catch (error) {
    console.error('[StateStorage] Failed to load analysis state:', error);
    return null;
  }
}

/**
 * Clear analysis state
 */
export async function clearAnalysisState(): Promise<void> {
  try {
    await chrome.storage.session.remove(STORAGE_KEYS.ANALYSIS_STATE);
  } catch (error) {
    console.error('[StateStorage] Failed to clear analysis state:', error);
  }
}

/**
 * Save menu state
 */
export async function saveMenuState(state: Omit<StoredMenuState, 'timestamp'>): Promise<void> {
  try {
    const data: StoredMenuState = {
      ...state,
      timestamp: Date.now(),
    };
    await chrome.storage.session.set({ [STORAGE_KEYS.MENU_STATE]: data });
  } catch (error) {
    console.error('[StateStorage] Failed to save menu state:', error);
  }
}

/**
 * Load menu state
 */
export async function loadMenuState(): Promise<StoredMenuState | null> {
  try {
    const result = await chrome.storage.session.get(STORAGE_KEYS.MENU_STATE);
    const state = result[STORAGE_KEYS.MENU_STATE] as StoredMenuState | undefined;
    
    if (state && Date.now() - state.timestamp > 60 * 60 * 1000) {
      await clearMenuState();
      return null;
    }
    
    return state || null;
  } catch (error) {
    console.error('[StateStorage] Failed to load menu state:', error);
    return null;
  }
}

/**
 * Clear menu state
 */
export async function clearMenuState(): Promise<void> {
  try {
    await chrome.storage.session.remove(STORAGE_KEYS.MENU_STATE);
  } catch (error) {
    console.error('[StateStorage] Failed to clear menu state:', error);
  }
}

/**
 * Save traversal state
 */
export async function saveTraversalState(state: Omit<StoredTraversalState, 'timestamp'>): Promise<void> {
  try {
    const data: StoredTraversalState = {
      ...state,
      timestamp: Date.now(),
    };
    await chrome.storage.session.set({ [STORAGE_KEYS.TRAVERSAL_STATE]: data });
  } catch (error) {
    console.error('[StateStorage] Failed to save traversal state:', error);
  }
}

/**
 * Load traversal state
 */
export async function loadTraversalState(): Promise<StoredTraversalState | null> {
  try {
    const result = await chrome.storage.session.get(STORAGE_KEYS.TRAVERSAL_STATE);
    const state = result[STORAGE_KEYS.TRAVERSAL_STATE] as StoredTraversalState | undefined;
    
    if (state && Date.now() - state.timestamp > 60 * 60 * 1000) {
      await clearTraversalState();
      return null;
    }
    
    return state || null;
  } catch (error) {
    console.error('[StateStorage] Failed to load traversal state:', error);
    return null;
  }
}

/**
 * Clear traversal state
 */
export async function clearTraversalState(): Promise<void> {
  try {
    await chrome.storage.session.remove(STORAGE_KEYS.TRAVERSAL_STATE);
  } catch (error) {
    console.error('[StateStorage] Failed to clear traversal state:', error);
  }
}

/**
 * Save active tab index
 */
export async function saveActiveTab(tabKey: string): Promise<void> {
  try {
    await chrome.storage.session.set({ [STORAGE_KEYS.ACTIVE_TAB]: tabKey });
  } catch (error) {
    console.error('[StateStorage] Failed to save active tab:', error);
  }
}

/**
 * Load active tab index
 */
export async function loadActiveTab(): Promise<string | null> {
  try {
    const result = await chrome.storage.session.get(STORAGE_KEYS.ACTIVE_TAB);
    return result[STORAGE_KEYS.ACTIVE_TAB] as string || null;
  } catch (error) {
    console.error('[StateStorage] Failed to load active tab:', error);
    return null;
  }
}

/**
 * Clear all popup state
 */
export async function clearAllState(): Promise<void> {
  try {
    await chrome.storage.session.remove(Object.values(STORAGE_KEYS));
  } catch (error) {
    console.error('[StateStorage] Failed to clear all state:', error);
  }
}
