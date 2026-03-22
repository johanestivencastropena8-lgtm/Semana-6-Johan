import { useState, useCallback } from 'react';

/**
 * Hook para manejar estados booleanos (true/false).
 * Ideal para Sidebar y controles de UI.
 */
export function useToggle(initialState: boolean = false): [boolean, () => void] {
  const [state, setState] = useState<boolean>(initialState);

  const toggle = useCallback(() => {
    setState(prev => !prev);
  }, []);

  return [state, toggle];
}