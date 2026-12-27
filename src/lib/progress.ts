'use client';

import { PlaygroundLabId } from '@/types/security';

export interface SecQaProgress {
  completedModules: string[];
  solvedLabs: PlaygroundLabId[];
  checkedItems: string[];
}

const STORAGE_KEY = 'secqa_academy_progress_v1';

const DEFAULT_PROGRESS: SecQaProgress = {
  completedModules: [],
  solvedLabs: [],
  checkedItems: [],
};

export function loadProgress(): SecQaProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SecQaProgress>;
    return {
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      solvedLabs: Array.isArray(parsed.solvedLabs) ? parsed.solvedLabs : [],
      checkedItems: Array.isArray(parsed.checkedItems) ? parsed.checkedItems : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(next: SecQaProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('secqa-progress-updated'));
  } catch {
    // Ignore storage quota errors
  }
}

export function toggleModuleCompleted(slug: string): SecQaProgress {
  const current = loadProgress();
  const exists = current.completedModules.includes(slug);
  const completedModules = exists
    ? current.completedModules.filter((s) => s !== slug)
    : [...current.completedModules, slug];
  const next = { ...current, completedModules };
  saveProgress(next);
  return next;
}

export function markLabSolved(labId: PlaygroundLabId): SecQaProgress {
  const current = loadProgress();
  if (current.solvedLabs.includes(labId)) return current;
  const next = { ...current, solvedLabs: [...current.solvedLabs, labId] };
  saveProgress(next);
  return next;
}

export function toggleChecklistItem(id: string): SecQaProgress {
  const current = loadProgress();
  const exists = current.checkedItems.includes(id);
  const checkedItems = exists
    ? current.checkedItems.filter((item) => item !== id)
    : [...current.checkedItems, id];
  const next = { ...current, checkedItems };
  saveProgress(next);
  return next;
}

export function resetProgress(): SecQaProgress {
  saveProgress(DEFAULT_PROGRESS);
  return DEFAULT_PROGRESS;
}
