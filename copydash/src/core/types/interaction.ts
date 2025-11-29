/**
 * Interaction Types - describes interactive targets (tabs, buttons, toggles)
 * that should be triggered automatically during traversal.
 */

export type InteractionType = 'tab' | 'button' | 'toggle';

export interface InteractionTarget {
  id: string;
  type: InteractionType;
  label: string;
  group?: string;
  groupLabel?: string;
  description?: string;
  selector: string;
  order: number;
  source?: string;
  attributes?: Record<string, string>;
}

export interface InteractionContext {
  targetId: string;
  type: InteractionType;
  label: string;
  group?: string;
  groupLabel?: string;
  source?: string;
}

export interface InteractionTargetsResponse {
  success: boolean;
  targets: InteractionTarget[];
  error?: string;
}

export interface InteractionRunResult {
  success: boolean;
  targetId: string;
  error?: string;
}
