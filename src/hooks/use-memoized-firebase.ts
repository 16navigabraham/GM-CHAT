import { useMemo, DependencyList } from 'react';

type MemoFirebase<T> = T & { __memo?: boolean };

export function useMemoizedFirebase<T>(factory: () => T, deps: DependencyList): T | MemoFirebase<T> {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const memoized = useMemo(factory, deps);

  if (typeof memoized !== 'object' || memoized === null) {
    return memoized;
  }

  // This is a bit of a hack to ensure that the memoized value is not
  // re-created on every render.
  (memoized as MemoFirebase<T>).__memo = true;

  return memoized;
}
