import type { GetPageInfoMessage } from '@core/messaging/messages';

const CONNECTION_ERRORS = [
  'Could not establish connection. Receiving end does not exist.',
  'The message port closed before a response was received.',
];

function isMissingReceiverError(error: unknown): boolean {
  const message = (() => {
    if (typeof error === 'string') {
      return error;
    }
    if (error instanceof Error) {
      return error.message;
    }
    if (typeof chrome !== 'undefined' && chrome.runtime?.lastError?.message) {
      return chrome.runtime.lastError.message;
    }
    return '';
  })();

  return CONNECTION_ERRORS.some(fragment => message.includes(fragment));
}

async function pingContentScript(tabId: number): Promise<'ready' | 'missing'> {
  const message: GetPageInfoMessage = { type: 'GET_PAGE_INFO' };
  try {
    const response = await chrome.tabs.sendMessage(tabId, message);
    return response ? 'ready' : 'missing';
  } catch (error) {
    if (isMissingReceiverError(error)) {
      return 'missing';
    }
    throw error instanceof Error ? error : new Error(String(error));
  }
}

function reloadTab(tabId: number): Promise<void> {
  return new Promise((resolve, reject) => {
    chrome.tabs.reload(tabId, undefined, () => {
      const err = chrome.runtime?.lastError;
      if (err) {
        reject(new Error(err.message));
        return;
      }
      resolve();
    });
  });
}

function waitForTabComplete(tabId: number, timeout = 15000): Promise<void> {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      cleanup();
      reject(new Error('等待页面加载超时'));
    }, timeout);

    const listener = (updatedTabId: number, changeInfo: chrome.tabs.TabChangeInfo) => {
      if (updatedTabId === tabId && changeInfo.status === 'complete') {
        cleanup();
        resolve();
      }
    };

    const cleanup = () => {
      clearTimeout(timeoutId);
      chrome.tabs.onUpdated.removeListener(listener);
    };

    chrome.tabs.onUpdated.addListener(listener);
  });
}

export async function ensureContentScriptReady(
  tabId: number,
  options?: { autoReload?: boolean; waitTimeout?: number }
): Promise<{ ready: boolean; reloaded: boolean }> {
  const initialPing = await pingContentScript(tabId);
  if (initialPing === 'ready') {
    return { ready: true, reloaded: false };
  }

  if (options?.autoReload === false) {
    return { ready: false, reloaded: false };
  }

  await reloadTab(tabId);
  await waitForTabComplete(tabId, options?.waitTimeout);

  const secondPing = await pingContentScript(tabId);
  return { ready: secondPing === 'ready', reloaded: true };
}
