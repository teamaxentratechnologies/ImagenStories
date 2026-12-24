import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '../components/layout/PublicLayout';
import { LoadingState } from '../components/ui/StateFeedback';
import { ROUTES } from '../config/routes';

const HomePage = React.lazy(() =>
  import('../pages/public/HomePage').then((m) => ({ default: m.HomePage }))
);
const ServicesPage = React.lazy(() =>
  import('../pages/public/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = React.lazy(() =>
  import('../pages/public/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const PortfolioPage = React.lazy(() =>
  import('../pages/public/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const StoriesPage = React.lazy(() =>
  import('../pages/public/StoriesPage').then((m) => ({ default: m.StoriesPage }))
);
const FilmsPage = React.lazy(() =>
  import('../pages/public/FilmsPage').then((m) => ({ default: m.FilmsPage }))
);
const PackagesPage = React.lazy(() =>
  import('../pages/public/PackagesPage').then((m) => ({ default: m.PackagesPage }))
);
const BookingPage = React.lazy(() =>
  import('../pages/public/BookingPage').then((m) => ({ default: m.BookingPage }))
);
const AboutPage = React.lazy(() =>
  import('../pages/public/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = React.lazy(() =>
  import('../pages/public/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = React.lazy(() =>
  import('../pages/utility/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center p-8 bg-ivory">
      <div className="max-w-md w-full">
        <LoadingState message="Loading page…" />
      </div>
    </div>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path={ROUTES.home} element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:serviceSlug" element={<ServiceDetailPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="stories" element={<StoriesPage />} />
          <Route path="films" element={<FilmsPage />} />
          <Route path="packages" element={<PackagesPage />} />
          <Route path="booking" element={<BookingPage />} />
          <Route path="enquiry" element={<Navigate to={ROUTES.booking} replace />} />
          <Route path="inquire" element={<Navigate to={ROUTES.booking} replace />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
