/**
 * Load Detector - Detect when a page has fully loaded after navigation
 * 
 * Uses multiple signals:
 * - URL change detection
 * - DOM stability (MutationObserver)
 * - Network idle detection
 * - Specific element appearance
 */

export interface LoadDetectorOptions {
  /** Timeout in milliseconds before giving up */
  timeout?: number;
  /** Minimum time to wait for DOM to stabilize */
  stabilityDelay?: number;
  /** Selector for element that indicates page is ready */
  readySelector?: string;
  /** Check interval for stability */
  checkInterval?: number;
}

const DEFAULT_OPTIONS: Required<LoadDetectorOptions> = {
  timeout: 30000, // 30 seconds
  stabilityDelay: 500, // 500ms of no DOM changes
  readySelector: '',
  checkInterval: 100,
};

/**
 * Wait for DOM to become stable (no mutations for a period)
 */
export function waitForDomStability(options: LoadDetectorOptions = {}): Promise<void> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  return new Promise((resolve, reject) => {
    let lastMutationTime = Date.now();
    let checkTimer: ReturnType<typeof setInterval>;
    let timeoutTimer: ReturnType<typeof setTimeout>;
    
    const observer = new MutationObserver(() => {
      lastMutationTime = Date.now();
    });
    
    // Observe the entire document
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });
    
    // Check periodically if DOM has been stable
    checkTimer = setInterval(() => {
      const timeSinceLastMutation = Date.now() - lastMutationTime;
      if (timeSinceLastMutation >= opts.stabilityDelay) {
        cleanup();
        resolve();
      }
    }, opts.checkInterval);
    
    // Timeout
    timeoutTimer = setTimeout(() => {
      cleanup();
      reject(new Error(`DOM stability timeout after ${opts.timeout}ms`));
    }, opts.timeout);
    
    function cleanup() {
      observer.disconnect();
      clearInterval(checkTimer);
      clearTimeout(timeoutTimer);
    }
  });
}

/**
 * Wait for a specific element to appear in DOM
 */
export function waitForElement(
  selector: string,
  options: LoadDetectorOptions = {}
): Promise<Element> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  return new Promise((resolve, reject) => {
    // Check if already present
    const existing = document.querySelector(selector);
    if (existing) {
      resolve(existing);
      return;
    }
    
    let timeoutTimer: ReturnType<typeof setTimeout>;
    
    const observer = new MutationObserver(() => {
      const element = document.querySelector(selector);
      if (element) {
        cleanup();
        resolve(element);
      }
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
    
    timeoutTimer = setTimeout(() => {
      cleanup();
      reject(new Error(`Element "${selector}" not found after ${opts.timeout}ms`));
    }, opts.timeout);
    
    function cleanup() {
      observer.disconnect();
      clearTimeout(timeoutTimer);
    }
  });
}

/**
 * Wait for URL to change
 */
export function waitForUrlChange(
  currentUrl: string,
  options: LoadDetectorOptions = {}
): Promise<string> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  return new Promise((resolve, reject) => {
    let checkTimer: ReturnType<typeof setInterval>;
    let timeoutTimer: ReturnType<typeof setTimeout>;
    
    checkTimer = setInterval(() => {
      const newUrl = window.location.href;
      if (newUrl !== currentUrl) {
        cleanup();
        resolve(newUrl);
      }
    }, opts.checkInterval);
    
    timeoutTimer = setTimeout(() => {
      cleanup();
      reject(new Error(`URL did not change from "${currentUrl}" after ${opts.timeout}ms`));
    }, opts.timeout);
    
    function cleanup() {
      clearInterval(checkTimer);
      clearTimeout(timeoutTimer);
    }
  });
}

/**
 * Wait for page to be fully loaded after navigation
 * Combines URL change + DOM stability
 */
export async function waitForPageLoad(
  options: LoadDetectorOptions = {}
): Promise<void> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  // Wait for document ready state
  if (document.readyState !== 'complete') {
    await new Promise<void>(resolve => {
      const handler = () => {
        if (document.readyState === 'complete') {
          window.removeEventListener('load', handler);
          resolve();
        }
      };
      window.addEventListener('load', handler);
    });
  }
  
  // Wait for DOM to stabilize
  await waitForDomStability({
    ...opts,
    timeout: Math.min(opts.timeout, 10000), // Max 10s for stability
  });
  
  // Optionally wait for specific element
  if (opts.readySelector) {
    await waitForElement(opts.readySelector, opts);
  }
}

/**
 * Detect if page is a SPA (Single Page Application)
 */
export function detectSpaFramework(): {
  isSpa: boolean;
  framework?: 'react' | 'vue' | 'angular' | 'unknown';
} {
  // Check for React
  if ((window as any).__REACT_DEVTOOLS_GLOBAL_HOOK__ || 
      document.querySelector('[data-reactroot]') ||
      document.querySelector('#root[data-v]')) {
    return { isSpa: true, framework: 'react' };
  }
  
  // Check for Vue
  if ((window as any).__VUE__ || 
      (window as any).__VUE_DEVTOOLS_GLOBAL_HOOK__ ||
      document.querySelector('[data-v-]')) {
    return { isSpa: true, framework: 'vue' };
  }
  
  // Check for Angular
  if ((window as any).ng || 
      document.querySelector('[ng-version]') ||
      document.querySelector('app-root')) {
    return { isSpa: true, framework: 'angular' };
  }
  
  // Check for common SPA patterns
  const hasHistoryApi = typeof window.history.pushState === 'function';
  const hasHashRouting = window.location.hash.includes('/');
  const hasRouterOutlet = document.querySelector('router-outlet, [router-outlet]');
  
  if (hasRouterOutlet || hasHashRouting) {
    return { isSpa: true, framework: 'unknown' };
  }
  
  return { isSpa: hasHistoryApi, framework: undefined };
}

/**
 * Create a page load promise with timeout
 */
export function createLoadPromise(
  options: LoadDetectorOptions = {}
): {
  promise: Promise<void>;
  cancel: () => void;
} {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  let cancelled = false;
  let rejectFn: (reason?: any) => void;
  
  const promise = new Promise<void>((resolve, reject) => {
    rejectFn = reject;
    
    if (cancelled) {
      reject(new Error('Load detection cancelled'));
      return;
    }
    
    waitForPageLoad(opts)
      .then(() => {
        if (!cancelled) resolve();
      })
      .catch(error => {
        if (!cancelled) reject(error);
      });
  });
  
  return {
    promise,
    cancel: () => {
      cancelled = true;
      rejectFn?.(new Error('Load detection cancelled'));
    },
  };
}

export default {
  waitForDomStability,
  waitForElement,
  waitForUrlChange,
  waitForPageLoad,
  detectSpaFramework,
  createLoadPromise,
};
