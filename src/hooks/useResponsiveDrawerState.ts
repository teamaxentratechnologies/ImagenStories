import { useCallback, useState } from 'react';

interface ResponsiveDrawerKey {
  routeKey: string;
  isDesktop: boolean;
  identityKey?: string;
}

interface DrawerInternalState extends ResponsiveDrawerKey {
  open: boolean;
}

/**
 * Pure transition helper (exported for automated regression testing).
 * Determines whether a previously open drawer must be invalidated when
 * route/history key, responsive breakpoint, or active demo identity/role changes.
 */
export function shouldInvalidateDrawerState(
  prev: ResponsiveDrawerKey,
  next: ResponsiveDrawerKey
): boolean {
  return (
    prev.routeKey !== next.routeKey ||
    prev.isDesktop !== next.isDesktop ||
    (prev.identityKey ?? '') !== (next.identityKey ?? '')
  );
}

/**
 * Manages mobile/portal drawer open state with immediate render-time
 * invalidation on route/history, breakpoint, or identity/role transitions
 * (fixes F02-R03: Mobile->Desktop->Mobile, Route A->B->A, Role A->B->A
 * never resurrect a previously dismissed or stale drawer).
 */
export function useResponsiveDrawerState({
  routeKey,
  isDesktop,
  identityKey = '',
}: ResponsiveDrawerKey) {
  const [state, setState] = useState<DrawerInternalState>({
    open: false,
    routeKey,
    isDesktop,
    identityKey,
  });

  const nextKey: ResponsiveDrawerKey = { routeKey, isDesktop, identityKey };
  const invalidated = shouldInvalidateDrawerState(state, nextKey);

  if (invalidated) {
    setState({ open: false, routeKey, isDesktop, identityKey });
  }

  const openDrawer = useCallback(() => {
    if (!isDesktop) {
      setState({ open: true, routeKey, isDesktop, identityKey });
    }
  }, [isDesktop, routeKey, identityKey]);

  const closeDrawer = useCallback(
    () => setState({ open: false, routeKey, isDesktop, identityKey }),
    [isDesktop, routeKey, identityKey]
  );

  const toggleDrawer = useCallback(() => {
    if (isDesktop) {
      setState({ open: false, routeKey, isDesktop, identityKey });
      return;
    }
    setState((current) => ({
      open: shouldInvalidateDrawerState(current, nextKey) ? true : !current.open,
      routeKey,
      isDesktop,
      identityKey,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDesktop, routeKey, identityKey]);

  const isOpen = !isDesktop && !invalidated && state.open;

  return { isOpen, openDrawer, closeDrawer, toggleDrawer };
}
