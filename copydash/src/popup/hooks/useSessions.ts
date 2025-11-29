/**
 * useSessions - React hook for managing analysis sessions
 */

import { useState, useEffect, useCallback } from 'react';
import type { AnalysisSession } from '@core/types/session';
import type { Page } from '@core/types/analysis';

export interface UseSessionsReturn {
  sessions: AnalysisSession[];
  selectedSession: AnalysisSession | null;
  sessionPages: Page[];
  loading: boolean;
  error: string | null;
  loadSessions: () => Promise<void>;
  selectSession: (session: AnalysisSession | null) => void;
  deleteSession: (sessionId: string) => Promise<void>;
  renameSession: (sessionId: string, newName: string) => Promise<void>;
}

interface MessageResponse {
  success: boolean;
  data?: unknown;
  error?: string;
}

export function useSessions(): UseSessionsReturn {
  const [sessions, setSessions] = useState<AnalysisSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<AnalysisSession | null>(null);
  const [sessionPages, setSessionPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Load all sessions
   */
  const loadSessions = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await chrome.runtime.sendMessage({
        type: 'GET_SESSIONS',
      }) as MessageResponse;

      if (response.success && response.data) {
        setSessions(response.data as AnalysisSession[]);
      } else {
        setError(response.error || '加载会话失败');
      }
    } catch (err) {
      console.error('[useSessions] Load sessions error:', err);
      setError('加载会话失败');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Select a session and load its pages
   */
  const selectSession = useCallback(async (session: AnalysisSession | null) => {
    setSelectedSession(session);
    setSessionPages([]);

    if (!session) return;

    try {
      const response = await chrome.runtime.sendMessage({
        type: 'GET_SESSION_PAGES',
        sessionId: session.id,
      }) as MessageResponse;

      if (response.success && response.data) {
        setSessionPages(response.data as Page[]);
      }
    } catch (err) {
      console.error('[useSessions] Load session pages error:', err);
    }
  }, []);

  /**
   * Delete a session
   */
  const deleteSession = useCallback(async (sessionId: string) => {
    setLoading(true);

    try {
      const response = await chrome.runtime.sendMessage({
        type: 'DELETE_SESSION',
        sessionId,
      }) as MessageResponse;

      if (response.success) {
        // Remove from local state
        setSessions(prev => prev.filter(s => s.id !== sessionId));
        
        // Clear selection if deleted session was selected
        if (selectedSession?.id === sessionId) {
          setSelectedSession(null);
          setSessionPages([]);
        }
      } else {
        setError(response.error || '删除会话失败');
      }
    } catch (err) {
      console.error('[useSessions] Delete session error:', err);
      setError('删除会话失败');
    } finally {
      setLoading(false);
    }
  }, [selectedSession]);

  /**
   * Rename a session
   */
  const renameSession = useCallback(async (sessionId: string, newName: string) => {
    try {
      const response = await chrome.runtime.sendMessage({
        type: 'RENAME_SESSION',
        sessionId,
        name: newName,
      }) as MessageResponse;

      if (response.success) {
        // Update local state
        setSessions(prev => prev.map(s => 
          s.id === sessionId ? { ...s, name: newName } : s
        ));
        
        // Update selected session if renamed
        if (selectedSession?.id === sessionId) {
          setSelectedSession(prev => prev ? { ...prev, name: newName } : null);
        }
      } else {
        setError(response.error || '重命名会话失败');
      }
    } catch (err) {
      console.error('[useSessions] Rename session error:', err);
      setError('重命名会话失败');
    }
  }, [selectedSession]);

  /**
   * Load sessions on mount
   */
  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  /**
   * Listen for storage updates
   */
  useEffect(() => {
    const handleMessage = (message: { type: string }) => {
      if (message.type === 'STORAGE_UPDATE') {
        loadSessions();
      }
    };

    chrome.runtime.onMessage.addListener(handleMessage);
    return () => chrome.runtime.onMessage.removeListener(handleMessage);
  }, [loadSessions]);

  return {
    sessions,
    selectedSession,
    sessionPages,
    loading,
    error,
    loadSessions,
    selectSession,
    deleteSession,
    renameSession,
  };
}

export default useSessions;
