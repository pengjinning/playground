/**
 * Toast - Notification utilities using Antd message
 */

import { message } from 'antd';
import type { MessageInstance } from 'antd/es/message/interface';

// Message instance
let messageApi: MessageInstance | null = null;

/**
 * Initialize message API
 * Call this in App component with useMessage hook
 */
export function initMessageApi(api: MessageInstance) {
  messageApi = api;
}

/**
 * Toast notification helpers
 */
export const toast = {
  success: (content: string, duration = 2) => {
    if (messageApi) {
      messageApi.success(content, duration);
    } else {
      message.success(content, duration);
    }
  },
  
  error: (content: string, duration = 3) => {
    if (messageApi) {
      messageApi.error(content, duration);
    } else {
      message.error(content, duration);
    }
  },
  
  warning: (content: string, duration = 3) => {
    if (messageApi) {
      messageApi.warning(content, duration);
    } else {
      message.warning(content, duration);
    }
  },
  
  info: (content: string, duration = 2) => {
    if (messageApi) {
      messageApi.info(content, duration);
    } else {
      message.info(content, duration);
    }
  },
  
  loading: (content: string, duration = 0) => {
    if (messageApi) {
      return messageApi.loading(content, duration);
    }
    return message.loading(content, duration);
  },
};

/**
 * Show success toast
 */
export function showSuccess(msg: string) {
  toast.success(msg);
}

/**
 * Show error toast
 */
export function showError(msg: string) {
  toast.error(msg);
}

/**
 * Show warning toast
 */
export function showWarning(msg: string) {
  toast.warning(msg);
}

/**
 * Show info toast
 */
export function showInfo(msg: string) {
  toast.info(msg);
}

/**
 * Show loading toast and return hide function
 */
export function showLoading(msg: string): () => void {
  const hide = toast.loading(msg);
  return () => {
    if (typeof hide === 'function') {
      hide();
    }
  };
}

export default toast;
