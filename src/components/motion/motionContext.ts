import { createContext, useContext } from 'react';
import { MOTION_PROFILES, MotionProfile } from '../../config/motion';

export interface MotionContextValue {
  profile: MotionProfile;
  isPublicRoute: boolean;
  preloaderDone: boolean;
  completePreloader: () => void;
  scrollToTop: (immediate?: boolean) => void;
  refreshScrollTriggers: () => void;
}

const DEFAULT_CONTEXT: MotionContextValue = {
  profile: MOTION_PROFILES['standard-desktop'],
  isPublicRoute: true,
  preloaderDone: true,
  completePreloader: () => {},
  scrollToTop: (immediate = true) => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    }
  },
  refreshScrollTriggers: () => {},
};

export const MotionContext = createContext<MotionContextValue>(DEFAULT_CONTEXT);

export function useMotionProfile(): MotionContextValue {
  return useContext(MotionContext);
}
