'use client';

import { useLayoutEffect, useEffect, useRef } from 'react';
import { gsap } from '@/utilities/gsap';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Custom hook providing a scoped GSAP context for auto-reverting animations on unmount.
 */
export function useGSAPContext(
  func: (context: gsap.Context) => void,
  scope?: React.RefObject<HTMLElement | null>
) {
  const funcRef = useRef(func);
  funcRef.current = func;

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context((self) => {
      funcRef.current(self);
    }, scope?.current || undefined);

    return () => ctx.revert();
  }, [scope]);
}
