/**
 * Session Types - Types for analysis session management
 * Based on data-model.md specifications
 */

/**
 * Session status
 */
export type SessionStatus = 
  | 'idle'           // Initial state
  | 'analyzing'      // Currently analyzing
  | 'traversing'     // Auto-traversing menu pages
  | 'paused'         // Traversal paused
  | 'completed'      // All pages analyzed
  | 'failed'         // Analysis failed
  | 'exporting';     // Generating project

/**
 * Traversal state for automatic menu navigation
 */
export interface TraversalState {
  currentMenuItemId?: string;
  currentPageUrl?: string;
  visitedMenuItems: string[];
  pendingMenuItems: string[];
  failedMenuItems: string[];
  startedAt?: number;
  pausedAt?: number;
  resumedAt?: number;
}

/**
 * Analysis session - top level container for analysis work
 */
export interface AnalysisSession {
  id: string;
  name: string;
  rootUrl: string; // Base URL of the admin panel
  status: SessionStatus;
  traversalState?: TraversalState;
  totalPages: number;
  analyzedPages: number;
  failedPages: number;
  createdAt: number;
  updatedAt: number;
  completedAt?: number;
}

/**
 * Session creation parameters
 */
export interface CreateSessionParams {
  name?: string;
  rootUrl: string;
}

/**
 * Session update parameters
 */
export interface UpdateSessionParams {
  id: string;
  name?: string;
  status?: SessionStatus;
  traversalState?: TraversalState;
  totalPages?: number;
  analyzedPages?: number;
  failedPages?: number;
}

/**
 * Session summary for list display
 */
export interface SessionSummary {
  id: string;
  name: string;
  rootUrl: string;
  status: SessionStatus;
  progress: number; // 0-100 percentage
  totalPages: number;
  analyzedPages: number;
  createdAt: number;
  updatedAt: number;
}

/**
 * Session with related data
 */
export interface SessionWithDetails extends AnalysisSession {
  pages: import('./analysis').Page[];
  menu?: import('./menu').Menu;
  componentCount: number;
}
