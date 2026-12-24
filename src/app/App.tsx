import { BrowserRouter } from 'react-router-dom';
import { AppProviders } from './providers';
import { AppRoutes } from '../routes/AppRoutes';
import { AppErrorBoundary } from '../components/shared/AppErrorBoundary';
import { MotionProvider } from '../components/motion/MotionProvider';
import { BrandPreloader } from '../components/motion/BrandPreloader';
import { ScrollProgressBar } from '../components/motion/ScrollProgressBar';
import { CustomCursor } from '../components/motion/CustomCursor';

export default function App() {
  return (
    <AppErrorBoundary>
      <AppProviders>
        <BrowserRouter>
          <MotionProvider>
            <BrandPreloader />
            <ScrollProgressBar />
            <CustomCursor />
            <AppRoutes />
          </MotionProvider>
        </BrowserRouter>
      </AppProviders>
    </AppErrorBoundary>
  );
}
