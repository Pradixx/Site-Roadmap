import { useState, useCallback, useEffect } from 'react';
import type { Node } from '@/data/types';

interface UseDrawerReturn {
  node: Node | null;
  isOpen: boolean;
  isClosing: boolean;
  open: (node: Node) => void;
  close: () => void;
}

export function useDrawer(): UseDrawerReturn {
  const [node, setNode] = useState<Node | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const open = useCallback((n: Node) => {
    setIsClosing(false);
    setNode(n);
  }, []);

  const close = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setNode(null);
      setIsClosing(false);
    }, 220);
  }, []);

  useEffect(() => {
    if (!node) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [node, close]);

  return { node, isOpen: node !== null, isClosing, open, close };
}
