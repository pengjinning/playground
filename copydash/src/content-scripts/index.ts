// Admin Clone Extension - Content Script
// This script runs in the context of web pages and handles DOM analysis

import type { Page } from '@core/types/analysis';
import type { RecognizedComponent } from '@core/types/component';
import type { AnalyzePageMessage, AnalysisResultMessage } from '@core/messaging/messages';
import type { Menu } from '@core/types/menu';
import { 
  getPageMetadata,
} from './analyzers/dom-analyzer';
import { 
  analyzePageComponents, 
} from './analyzers/component-detector';
import { enhanceTableComponent } from './analyzers/table-analyzer';
import { enhanceFormComponent } from './analyzers/form-analyzer';
import { analyzePageLayout } from './analyzers/layout-analyzer';
import { analyzeMenu } from './analyzers/menu-analyzer';
import { navigateToMenuItem } from './traverser/navigation-controller';
import { waitForDomStability } from './traverser/load-detector';
import { collectInteractionTargets, resetInteractionCache, runInteractionTarget } from './traverser/interaction-controller';
import type { InteractionContext } from '@core/types/interaction';

console.log('[Admin Clone] Content script loaded');

function createFallbackMenu(): Menu {
  return {
    id: `menu-fallback-${Date.now()}`,
    items: [],
    type: 'inline',
    analyzedAt: Date.now(),
    rootUrl: window.location.origin,
    totalItems: 0,
    maxDepth: 0,
    sourceSelector: '',
  };
}

/**
 * Generate unique page ID
 */
function generatePageId(): string {
  return `page-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Enhance components with detailed configuration
 */
function enhanceComponents(components: RecognizedComponent[]): RecognizedComponent[] {
  return components.map(component => {
    switch (component.type) {
      case 'table':
        return enhanceTableComponent(component);
      case 'form':
        return enhanceFormComponent(component);
      default:
        return component;
    }
  });
}

/**
 * Perform full page analysis
 */
async function analyzePage(sessionId?: string, interactionContext?: InteractionContext): Promise<Page> {
  const startTime = Date.now();
  
  // Get page metadata
  const metadata = getPageMetadata();
  
  // Analyze layout
  const layout = analyzePageLayout();
  
  // Detect and analyze components
  let components = analyzePageComponents();
  components = enhanceComponents(components);
  
  // Create page object
  const page: Page = {
    id: generatePageId(),
    sessionId: sessionId || '',
    url: metadata.url,
    title: metadata.title,
    path: metadata.path,
    status: 'completed',
    layout,
    components,
    interactionContext,
    analyzedAt: Date.now(),
  };
  
  const duration = Date.now() - startTime;
  console.log(`[Admin Clone] Page analysis completed in ${duration}ms`, {
    url: page.url,
    componentCount: components.length,
    layout: {
      hasHeader: layout.hasHeader,
      hasSidebar: layout.hasSidebar,
    }
  });
  
  return page;
}

// Message handler for communication with background and popup
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  console.log('[Admin Clone] Content script received message:', message);
  
  switch (message.type) {
    case 'ANALYZE_PAGE': {
      const analyzeMessage = message as AnalyzePageMessage;
      
      // Perform analysis asynchronously
      analyzePage(analyzeMessage.sessionId, analyzeMessage.interactionContext)
        .then(page => {
          const response: AnalysisResultMessage = {
            type: 'ANALYSIS_RESULT',
            result: {
              success: true,
              page,
              duration: page.analyzedAt ? Date.now() - page.analyzedAt : 0,
            },
          };
          sendResponse(response);
        })
        .catch(error => {
          console.error('[Admin Clone] Analysis failed:', error);
          const response: AnalysisResultMessage = {
            type: 'ANALYSIS_RESULT',
            result: {
              success: false,
              error: error.message || 'Unknown error during analysis',
            },
          };
          sendResponse(response);
        });
      
      return true; // Keep channel open for async response
    }
    
    case 'GET_PAGE_INFO':
      sendResponse({
        type: 'PAGE_INFO',
        data: {
          url: window.location.href,
          title: document.title,
          readyState: document.readyState
        }
      });
      break;
    
    case 'ANALYZE_MENU': {
      try {
        const menu = analyzeMenu();
        if (menu) {
          sendResponse({
            type: 'MENU_RESULT',
            success: true,
            menu,
          });
        } else {
          sendResponse({
            type: 'MENU_RESULT',
            success: true,
            menu: createFallbackMenu(),
            fallback: true,
            warning: '未找到菜单结构，请确保页面包含侧边栏或导航菜单',
          });
        }
      } catch (error) {
        console.error('[Admin Clone] Menu analysis failed:', error);
        sendResponse({
          type: 'MENU_RESULT',
          success: false,
          error: error instanceof Error ? error.message : '菜单分析失败',
        });
      }
      break;
    }
    
    case 'TRAVERSE_NAVIGATE': {
      const { menuItem } = message;
      
      navigateToMenuItem(menuItem, {
        timeout: 15000,
        clickDelay: 300,
      })
        .then(async (result) => {
          if (result.success) {
            // Wait for DOM to stabilize after navigation
            await waitForDomStability({ stabilityDelay: 500, timeout: 5000 });
            resetInteractionCache();
          }
          sendResponse(result);
        })
        .catch(error => {
          sendResponse({
            success: false,
            url: window.location.href,
            error: error instanceof Error ? error.message : 'Navigation failed',
            duration: 0,
          });
        });
      
      return true; // Keep channel open for async response
    }
    
    case 'COLLECT_INTERACTIONS': {
      try {
        const limit = typeof message.limit === 'number' ? message.limit : undefined;
        const targets = collectInteractionTargets(limit);
        sendResponse({
          type: 'INTERACTION_TARGETS',
          result: {
            success: true,
            targets,
          },
        });
      } catch (error) {
        sendResponse({
          type: 'INTERACTION_TARGETS',
          result: {
            success: false,
            targets: [],
            error: error instanceof Error ? error.message : 'collect interactions failed',
          },
        });
      }
      break;
    }
    
    case 'RUN_INTERACTION': {
      runInteractionTarget(message.targetId)
        .then(result => {
          sendResponse({
            type: 'INTERACTION_RUN_RESULT',
            result,
          });
        })
        .catch(error => {
          sendResponse({
            type: 'INTERACTION_RUN_RESULT',
            result: {
              success: false,
              targetId: message.targetId,
              error: error instanceof Error ? error.message : 'interaction failed',
            },
          });
        });
      return true;
    }
    
    default:
      console.warn('[Admin Clone] Unknown message type:', message.type);
  }
  
  return true;
});

export {};
