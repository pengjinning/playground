/**
 * Page Traverser - Orchestrate automatic menu traversal
 * 
 * Coordinates:
 * - Menu item navigation
 * - Page analysis
 * - Progress tracking
 * - Error handling and recovery
 */

import type { MenuItem, Menu } from '@core/types/menu';
import type { Page } from '@core/types/analysis';
import { navigateToMenuItem } from './navigation-controller';
import { waitForDomStability } from './load-detector';

export type TraversalStatus = 'idle' | 'running' | 'paused' | 'completed' | 'error' | 'cancelled';

export interface TraversalProgress {
  status: TraversalStatus;
  totalItems: number;
  completedItems: number;
  currentItem: MenuItem | null;
  failedItems: MenuItem[];
  startTime: number;
  elapsedTime: number;
  estimatedRemainingTime: number;
}

export interface TraversalOptions {
  /** Delay between page navigations in ms */
  navigationDelay?: number;
  /** Maximum retries for failed navigations */
  maxRetries?: number;
  /** Timeout for each page analysis */
  analysisTimeout?: number;
  /** Skip items without paths */
  skipNonNavigable?: boolean;
  /** Callback when a page is analyzed */
  onPageAnalyzed?: (page: Page, menuItem: MenuItem) => void;
  /** Callback for progress updates */
  onProgress?: (progress: TraversalProgress) => void;
  /** Callback for errors */
  onError?: (error: Error, menuItem: MenuItem) => void;
}

const DEFAULT_OPTIONS: Required<Omit<TraversalOptions, 'onPageAnalyzed' | 'onProgress' | 'onError'>> = {
  navigationDelay: 1000,
  maxRetries: 2,
  analysisTimeout: 30000,
  skipNonNavigable: true,
};

/**
 * Extract all navigable menu items (flattened)
 */
function getNavigableItems(menu: Menu, skipNonNavigable: boolean): MenuItem[] {
  const items: MenuItem[] = [];
  
  function collect(menuItems: MenuItem[]) {
    for (const item of menuItems) {
      if (!skipNonNavigable || (item.path && !item.path.startsWith('#'))) {
        items.push(item);
      }
      if (item.children) {
        collect(item.children);
      }
    }
  }
  
  collect(menu.items);
  return items;
}

/**
 * Page Traverser Class
 */
export class PageTraverser {
  private options: Required<Omit<TraversalOptions, 'onPageAnalyzed' | 'onProgress' | 'onError'>>;
  private callbacks: Pick<TraversalOptions, 'onPageAnalyzed' | 'onProgress' | 'onError'>;
  
  private status: TraversalStatus = 'idle';
  private navigableItems: MenuItem[] = [];
  private currentIndex: number = 0;
  private failedItems: MenuItem[] = [];
  private analyzedPages: Map<string, Page> = new Map();
  private startTime: number = 0;
  private pausePromise: { resolve: () => void } | null = null;
  
  constructor(menu: Menu, options: TraversalOptions = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
    this.callbacks = {
      onPageAnalyzed: options.onPageAnalyzed,
      onProgress: options.onProgress,
      onError: options.onError,
    };
    this.navigableItems = getNavigableItems(menu, this.options.skipNonNavigable);
  }
  
  /**
   * Get current progress
   */
  getProgress(): TraversalProgress {
    const elapsedTime = this.startTime > 0 ? Date.now() - this.startTime : 0;
    const avgTimePerItem = this.currentIndex > 0 ? elapsedTime / this.currentIndex : 0;
    const remainingItems = this.navigableItems.length - this.currentIndex;
    
    return {
      status: this.status,
      totalItems: this.navigableItems.length,
      completedItems: this.currentIndex,
      currentItem: this.navigableItems[this.currentIndex] || null,
      failedItems: [...this.failedItems],
      startTime: this.startTime,
      elapsedTime,
      estimatedRemainingTime: avgTimePerItem * remainingItems,
    };
  }
  
  /**
   * Get all analyzed pages
   */
  getAnalyzedPages(): Page[] {
    return Array.from(this.analyzedPages.values());
  }
  
  /**
   * Start traversal
   */
  async start(): Promise<void> {
    if (this.status === 'running') {
      console.warn('[PageTraverser] Traversal already running');
      return;
    }
    
    this.status = 'running';
    this.startTime = Date.now();
    this.currentIndex = 0;
    this.failedItems = [];
    this.analyzedPages.clear();
    
    console.log('[PageTraverser] Starting traversal', {
      totalItems: this.navigableItems.length,
    });
    
    this.emitProgress();
    
    try {
      await this.traverseItems();
      
      if (this.status === 'running') {
        this.status = 'completed';
        console.log('[PageTraverser] Traversal completed', {
          analyzed: this.analyzedPages.size,
          failed: this.failedItems.length,
        });
      }
    } catch (error) {
      this.status = 'error';
      console.error('[PageTraverser] Traversal error:', error);
    }
    
    this.emitProgress();
  }
  
  /**
   * Pause traversal
   */
  pause(): void {
    if (this.status !== 'running') return;
    this.status = 'paused';
    console.log('[PageTraverser] Traversal paused');
    this.emitProgress();
  }
  
  /**
   * Resume traversal
   */
  resume(): void {
    if (this.status !== 'paused') return;
    this.status = 'running';
    console.log('[PageTraverser] Traversal resumed');
    
    if (this.pausePromise) {
      this.pausePromise.resolve();
      this.pausePromise = null;
    }
    
    this.emitProgress();
  }
  
  /**
   * Stop traversal
   */
  stop(): void {
    if (this.status === 'idle' || this.status === 'completed') return;
    this.status = 'cancelled';
    console.log('[PageTraverser] Traversal stopped');
    
    if (this.pausePromise) {
      this.pausePromise.resolve();
      this.pausePromise = null;
    }
    
    this.emitProgress();
  }
  
  /**
   * Traverse all menu items
   */
  private async traverseItems(): Promise<void> {
    while (this.currentIndex < this.navigableItems.length) {
      // Check if paused or stopped
      if (this.status === 'paused') {
        await new Promise<void>(resolve => {
          this.pausePromise = { resolve };
        });
      }
      
      // Re-check status after potential pause (status may have changed to running, cancelled, etc.)
      if (this.status !== 'running') break;
      
      const menuItem = this.navigableItems[this.currentIndex];
      await this.processMenuItem(menuItem);
      
      this.currentIndex++;
      this.emitProgress();
      
      // Delay between navigations
      if (this.currentIndex < this.navigableItems.length && this.status === 'running') {
        await new Promise(resolve => setTimeout(resolve, this.options.navigationDelay));
      }
    }
  }
  
  /**
   * Process a single menu item
   */
  private async processMenuItem(menuItem: MenuItem): Promise<void> {
    console.log('[PageTraverser] Processing:', menuItem.title, menuItem.path);
    
    let lastError: Error | null = null;
    
    for (let attempt = 0; attempt <= this.options.maxRetries; attempt++) {
      try {
        // Navigate to the menu item
        const navResult = await navigateToMenuItem(menuItem, {
          timeout: this.options.analysisTimeout,
        });
        
        if (!navResult.success) {
          throw new Error(navResult.error || 'Navigation failed');
        }
        
        // Wait for page to stabilize
        await waitForDomStability({ stabilityDelay: 500 });
        
        // Analyze the page (delegate to content script message)
        const page = await this.analyzePage(menuItem);
        
        if (page) {
          this.analyzedPages.set(menuItem.id, page);
          this.callbacks.onPageAnalyzed?.(page, menuItem);
        }
        
        return; // Success
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        console.warn(`[PageTraverser] Attempt ${attempt + 1} failed for ${menuItem.title}:`, lastError.message);
        
        if (attempt < this.options.maxRetries) {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
    }
    
    // All retries failed
    this.failedItems.push(menuItem);
    this.callbacks.onError?.(lastError || new Error('Unknown error'), menuItem);
  }
  
  /**
   * Analyze the current page
   */
  private async analyzePage(menuItem: MenuItem): Promise<Page | null> {
    // This will be called via message passing from the traversal coordinator
    // The actual analysis is done in the content script
    return new Promise((resolve) => {
      // Send message to perform analysis
      chrome.runtime.sendMessage({
        type: 'TRAVERSE_ANALYZE_PAGE',
        menuItemId: menuItem.id,
        url: window.location.href,
      }, (response) => {
        if (response?.success && response.page) {
          resolve(response.page);
        } else {
          resolve(null);
        }
      });
    });
  }
  
  /**
   * Emit progress update
   */
  private emitProgress(): void {
    this.callbacks.onProgress?.(this.getProgress());
  }
}

/**
 * Create a page traverser instance
 */
export function createTraverser(menu: Menu, options?: TraversalOptions): PageTraverser {
  return new PageTraverser(menu, options);
}

export default {
  PageTraverser,
  createTraverser,
};
