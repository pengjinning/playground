/**
 * Analysis Types - Types for page analysis results
 * Based on data-model.md specifications
 */

import type { RecognizedComponent } from './component';
import type { InteractionContext } from './interaction';

/**
 * Page analysis status
 */
export type PageStatus = 'pending' | 'analyzing' | 'completed' | 'failed' | 'skipped';

/**
 * Layout region information
 */
export interface LayoutRegion {
  type: 'header' | 'sidebar' | 'content' | 'footer' | 'breadcrumb';
  selector: string;
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

/**
 * Page layout information
 */
export interface LayoutInfo {
  hasHeader: boolean;
  hasSidebar: boolean;
  hasFooter: boolean;
  sidebarPosition?: 'left' | 'right';
  sidebarWidth?: number;
  headerHeight?: number;
  regions: LayoutRegion[];
}

/**
 * Page analysis result
 */
export interface Page {
  id: string;
  sessionId: string;
  url: string;
  title: string;
  path: string; // URL path without domain
  status: PageStatus;
  layout: LayoutInfo;
  components: RecognizedComponent[];
  menuPath?: string[]; // Menu items path to reach this page
  interactionContext?: InteractionContext; // Optional interaction details when analyzing triggered states
  analyzedAt?: number; // Timestamp
  error?: string;
}

/**
 * Page analysis request
 */
export interface AnalysisRequest {
  url: string;
  includeStyles?: boolean;
  maxDepth?: number; // Max component nesting depth
}

/**
 * Page analysis result message
 */
export interface AnalysisResult {
  success: boolean;
  page?: Page;
  error?: string;
  duration?: number; // Analysis duration in ms
}

/**
 * DOM snapshot for analysis
 */
export interface DOMSnapshot {
  html: string;
  url: string;
  title: string;
  timestamp: number;
  viewport: {
    width: number;
    height: number;
  };
}

/**
 * Analysis statistics
 */
export interface AnalysisStats {
  totalComponents: number;
  componentsByType: Record<string, number>;
  avgConfidence: number;
  duration: number;
}
