import { useState, useCallback } from 'react';
import type { NodeStatus, ProgressMap } from '@/data/types';

function storageKey(roadmapId: string) {
  return `devroadmap:progress:${roadmapId}`;
}

function load(roadmapId: string): ProgressMap {
  try {
    const raw = localStorage.getItem(storageKey(roadmapId));
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

function persist(roadmapId: string, map: ProgressMap) {
  localStorage.setItem(storageKey(roadmapId), JSON.stringify(map));
}

export function useProgress(roadmapId: string) {
  const [map, setMap] = useState<ProgressMap>(() => load(roadmapId));

  const setStatus = useCallback(
    (title: string, status: NodeStatus) => {
      setMap((prev) => {
        const next = { ...prev, [title]: status };
        persist(roadmapId, next);
        return next;
      });
    },
    [roadmapId],
  );

  const getStatus = useCallback(
    (title: string): NodeStatus => map[title] ?? 'none',
    [map],
  );

  const totalDone = Object.values(map).filter((s) => s === 'done').length;

  return { getStatus, setStatus, totalDone };
}
