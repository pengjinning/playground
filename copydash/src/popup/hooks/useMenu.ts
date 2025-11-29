/**
 * useMenu Hook - Manage menu analysis state
 */

import { useState, useCallback, useEffect } from 'react';
import type { Menu, MenuItem } from '@core/types/menu';
import { saveMenuState, loadMenuState, clearMenuState } from '../utils/state-storage';
import { ensureContentScriptReady } from '../utils/content-script';

export interface MenuState {
  status: 'idle' | 'analyzing' | 'done' | 'error';
  menu: Menu | null;
  selectedItem: MenuItem | null;
  error: string | null;
  warning: string | null;
  fallback: boolean;
}

export interface UseMenuReturn extends MenuState {
  analyzeMenu: () => Promise<void>;
  selectItem: (item: MenuItem | null) => void;
  reset: () => void;
  getNavigableItems: () => MenuItem[];
  isLoading: boolean;
}

const initialState: MenuState = {
  status: 'idle',
  menu: null,
  selectedItem: null,
  error: null,
  warning: null,
  fallback: false,
};

type MenuAnalysisResponse = {
  success: boolean;
  menu?: Menu | null;
  error?: string;
  warning?: string;
  fallback?: boolean;
};

export function useMenu(): UseMenuReturn {
  const [state, setState] = useState<MenuState>(initialState);
  const [isLoading, setIsLoading] = useState(true);

  // Load persisted state on mount
  useEffect(() => {
    loadMenuState().then(savedState => {
      if (savedState) {
        setState({
          status: savedState.status,
          menu: savedState.menu,
          selectedItem: null,
          error: savedState.error,
          warning: savedState.warning || null,
          fallback: savedState.fallback || false,
        });
      }
      setIsLoading(false);
    });
  }, []);

  // Persist state changes
  useEffect(() => {
    if (!isLoading) {
      saveMenuState({
        status: state.status,
        menu: state.menu,
        error: state.error,
        warning: state.warning,
        fallback: state.fallback,
      });
    }
  }, [state.status, state.menu, state.error, state.warning, state.fallback, isLoading]);

  const analyzeMenu = useCallback(async () => {
    setState(prev => ({ ...prev, status: 'analyzing', error: null, warning: null, fallback: false }));

    try {
      // Get current tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab?.id) {
        throw new Error('无法获取当前标签页');
      }

      const readiness = await ensureContentScriptReady(tab.id);
      if (!readiness.ready) {
        throw new Error('无法与页面通信，已尝试自动刷新页面但仍未成功。');
      }

      // Send menu analysis request to content script
      const response = await chrome.tabs.sendMessage(tab.id, { 
        type: 'ANALYZE_MENU' 
      }) as MenuAnalysisResponse;

      const menu = response.menu ?? undefined;
      const isFallback = Boolean(response.fallback) || !(menu?.items?.length);

      if (response.success && menu) {
        setState({
          status: 'done',
          menu: isFallback ? null : menu,
          selectedItem: null,
          error: null,
          warning: isFallback ? (response.warning || '未检测到菜单，已跳过导航分析') : null,
          fallback: isFallback,
        });
      } else if (response.success && response.fallback) {
        setState({
          status: 'done',
          menu: null,
          selectedItem: null,
          error: null,
          warning: response.warning || '未检测到菜单，已跳过导航分析',
          fallback: true,
        });
      } else {
        throw new Error(response.error || '菜单分析失败');
      }
    } catch (error) {
      console.error('[useMenu] Analysis failed:', error);
      setState({
        status: 'error',
        menu: null,
        selectedItem: null,
        error: error instanceof Error ? error.message : '未知错误',
        warning: null,
        fallback: false,
      });
    }
  }, []);

  const selectItem = useCallback((item: MenuItem | null) => {
    setState(prev => ({ ...prev, selectedItem: item }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
    clearMenuState();
  }, []);

  const getNavigableItems = useCallback((): MenuItem[] => {
    if (!state.menu) return [];
    
    const navigable: MenuItem[] = [];
    
    function collect(items: MenuItem[]) {
      for (const item of items) {
        if (item.path && !item.path.startsWith('#') && !item.path.startsWith('javascript:')) {
          navigable.push(item);
        }
        if (item.children) {
          collect(item.children);
        }
      }
    }
    
    collect(state.menu.items);
    return navigable;
  }, [state.menu]);

  return {
    ...state,
    analyzeMenu,
    selectItem,
    reset,
    getNavigableItems,
    isLoading,
  };
}
