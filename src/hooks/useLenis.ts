'use client';

import { createContext, useContext } from 'react';
import type Lenis from 'lenis';

export const LenisContext = createContext<Lenis | null>(null);

/**
 * Custom hook to access the current Lenis smooth-scroll instance.
 */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}
