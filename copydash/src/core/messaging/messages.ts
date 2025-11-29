/**
 * Extension Message Types - Type definitions for Chrome extension messaging
 */

import type { Page, AnalysisResult } from '../types/analysis';
import type { MenuAnalysisResult } from '../types/menu';
import type { TraversalState } from '../types/session';
import type { InteractionContext, InteractionRunResult, InteractionTargetsResponse } from '../types/interaction';

/**
 * Message types for communication between extension parts
 */
export type MessageType =
  // Basic
  | 'PING'
  | 'PONG'
  
  // Page Analysis
  | 'ANALYZE_PAGE'
  | 'ANALYSIS_RESULT'
  | 'GET_PAGE_INFO'
  | 'PAGE_INFO'
  | 'COLLECT_INTERACTIONS'
  | 'INTERACTION_TARGETS'
  | 'RUN_INTERACTION'
  | 'INTERACTION_RUN_RESULT'
  
  // Menu Analysis
  | 'ANALYZE_MENU'
  | 'MENU_RESULT'
  
  // Traversal
  | 'START_TRAVERSAL'
  | 'PAUSE_TRAVERSAL'
  | 'RESUME_TRAVERSAL'
  | 'STOP_TRAVERSAL'
  | 'TRAVERSAL_PROGRESS'
  | 'TRAVERSAL_COMPLETE'
  | 'CLICK_MENU_ITEM'
  | 'MENU_CLICK_RESULT'
  
  // Project Export
  | 'EXPORT_PROJECT'
  | 'EXPORT_RESULT'
  
  // Session Management
  | 'GET_SESSIONS'
  | 'SESSIONS_RESULT'
  | 'GET_SESSION_PAGES'
  | 'SESSION_PAGES_RESULT'
  | 'DELETE_SESSION'
  | 'DELETE_SESSION_RESULT'
  | 'RENAME_SESSION'
  | 'RENAME_SESSION_RESULT'
  
  // Storage Events
  | 'STORAGE_UPDATE';

/**
 * Base message structure
 */
export interface BaseMessage {
  type: MessageType;
  timestamp?: number;
}

/**
 * Ping message
 */
export interface PingMessage extends BaseMessage {
  type: 'PING';
}

/**
 * Pong response
 */
export interface PongMessage extends BaseMessage {
  type: 'PONG';
}

/**
 * Analyze page request
 */
export interface AnalyzePageMessage extends BaseMessage {
  type: 'ANALYZE_PAGE';
  sessionId?: string;
  options?: {
    includeStyles?: boolean;
    maxDepth?: number;
  };
  interactionContext?: InteractionContext;
}

/**
 * Analysis result response
 */
export interface AnalysisResultMessage extends BaseMessage {
  type: 'ANALYSIS_RESULT';
  result: AnalysisResult;
}

/**
 * Get page info request
 */
export interface GetPageInfoMessage extends BaseMessage {
  type: 'GET_PAGE_INFO';
}

/**
 * Page info response
 */
export interface PageInfoMessage extends BaseMessage {
  type: 'PAGE_INFO';
  data: {
    url: string;
    title: string;
    readyState: DocumentReadyState;
  };
}

export interface CollectInteractionsMessage extends BaseMessage {
  type: 'COLLECT_INTERACTIONS';
  limit?: number;
}

export interface InteractionTargetsMessage extends BaseMessage {
  type: 'INTERACTION_TARGETS';
  result: InteractionTargetsResponse;
}

export interface RunInteractionMessage extends BaseMessage {
  type: 'RUN_INTERACTION';
  targetId: string;
}

export interface InteractionRunResultMessage extends BaseMessage {
  type: 'INTERACTION_RUN_RESULT';
  result: InteractionRunResult;
}

/**
 * Analyze menu request
 */
export interface AnalyzeMenuMessage extends BaseMessage {
  type: 'ANALYZE_MENU';
  sessionId?: string;
}

/**
 * Menu analysis result
 */
export interface MenuResultMessage extends BaseMessage {
  type: 'MENU_RESULT';
  result: MenuAnalysisResult;
}

/**
 * Start traversal request
 */
export interface StartTraversalMessage extends BaseMessage {
  type: 'START_TRAVERSAL';
  sessionId: string;
}

/**
 * Pause traversal request
 */
export interface PauseTraversalMessage extends BaseMessage {
  type: 'PAUSE_TRAVERSAL';
}

/**
 * Resume traversal request
 */
export interface ResumeTraversalMessage extends BaseMessage {
  type: 'RESUME_TRAVERSAL';
}

/**
 * Stop traversal request
 */
export interface StopTraversalMessage extends BaseMessage {
  type: 'STOP_TRAVERSAL';
}

/**
 * Traversal progress update
 */
export interface TraversalProgressMessage extends BaseMessage {
  type: 'TRAVERSAL_PROGRESS';
  sessionId: string;
  state: TraversalState;
  currentPage?: Page;
  progress: number; // 0-100
}

/**
 * Traversal complete notification
 */
export interface TraversalCompleteMessage extends BaseMessage {
  type: 'TRAVERSAL_COMPLETE';
  sessionId: string;
  totalPages: number;
  successfulPages: number;
  failedPages: number;
}

/**
 * Click menu item request
 */
export interface ClickMenuItemMessage extends BaseMessage {
  type: 'CLICK_MENU_ITEM';
  menuItemId: string;
  selector: string;
}

/**
 * Menu click result
 */
export interface MenuClickResultMessage extends BaseMessage {
  type: 'MENU_CLICK_RESULT';
  success: boolean;
  newUrl?: string;
  error?: string;
}

/**
 * Export project request
 */
export interface ExportProjectMessage extends BaseMessage {
  type: 'EXPORT_PROJECT';
  sessionId: string;
  projectName: string;
}

/**
 * Export result response
 */
export interface ExportResultMessage extends BaseMessage {
  type: 'EXPORT_RESULT';
  success: boolean;
  downloadUrl?: string;
  error?: string;
}

/**
 * Union type of all messages
 */
export type ExtensionMessage =
  | PingMessage
  | PongMessage
  | AnalyzePageMessage
  | AnalysisResultMessage
  | GetPageInfoMessage
  | PageInfoMessage
  | AnalyzeMenuMessage
  | MenuResultMessage
  | CollectInteractionsMessage
  | InteractionTargetsMessage
  | RunInteractionMessage
  | InteractionRunResultMessage
  | StartTraversalMessage
  | PauseTraversalMessage
  | ResumeTraversalMessage
  | StopTraversalMessage
  | TraversalProgressMessage
  | TraversalCompleteMessage
  | ClickMenuItemMessage
  | MenuClickResultMessage
  | ExportProjectMessage
  | ExportResultMessage;

/**
 * Send message to background script
 */
export function sendToBackground<T extends ExtensionMessage>(message: T): Promise<ExtensionMessage> {
  return chrome.runtime.sendMessage(message);
}

/**
 * Send message to content script in a tab
 */
export function sendToTab<T extends ExtensionMessage>(tabId: number, message: T): Promise<ExtensionMessage> {
  return chrome.tabs.sendMessage(tabId, message);
}

/**
 * Send message to popup (from background)
 */
export async function sendToPopup<T extends ExtensionMessage>(message: T): Promise<void> {
  try {
    await chrome.runtime.sendMessage(message);
  } catch {
    // Popup might not be open, ignore error
  }
}
