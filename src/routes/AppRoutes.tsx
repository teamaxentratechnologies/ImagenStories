import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '../components/layout/PublicLayout';
import { ClientLoungeLayout } from '../components/layout/ClientLoungeLayout';
import { StudioManagerLayout } from '../components/layout/StudioManagerLayout';
import { LoadingState } from '../components/ui/StateFeedback';
import { ProtectedRoute } from './ProtectedRoute';
import { ROUTES } from '../config/routes';

// Route-based lazy loading for performance foundation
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

const ClientLoginPage = React.lazy(() =>
  import('../pages/client/ClientLoginPage').then((m) => ({ default: m.ClientLoginPage }))
);
const ClientOverviewPage = React.lazy(() =>
  import('../pages/client/ClientOverviewPage').then((m) => ({ default: m.ClientOverviewPage }))
);
const ClientGalleryPage = React.lazy(() =>
  import('../pages/client/ClientGalleryPage').then((m) => ({ default: m.ClientGalleryPage }))
);
const ClientDeliverablesPage = React.lazy(() =>
  import('../pages/client/ClientDeliverablesPage').then((m) => ({
    default: m.ClientDeliverablesPage,
  }))
);
const ClientTimelinePage = React.lazy(() =>
  import('../pages/client/ClientTimelinePage').then((m) => ({ default: m.ClientTimelinePage }))
);

const AdminLoginPage = React.lazy(() =>
  import('../pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const StudioOverviewPage = React.lazy(() =>
  import('../pages/admin/StudioOverviewPage').then((m) => ({ default: m.StudioOverviewPage }))
);
const StudioBookingsPage = React.lazy(() =>
  import('../pages/admin/StudioBookingsPage').then((m) => ({ default: m.StudioBookingsPage }))
);
const StudioClientsPage = React.lazy(() =>
  import('../pages/admin/StudioClientsPage').then((m) => ({ default: m.StudioClientsPage }))
);
const StudioDeliveriesPage = React.lazy(() =>
  import('../pages/admin/StudioDeliveriesPage').then((m) => ({ default: m.StudioDeliveriesPage }))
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
        {/* 1. Public Website */}
        <Route path={ROUTES.home} element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:serviceSlug" element={<ServiceDetailPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="stories" element={<StoriesPage />} />
          <Route path="films" element={<FilmsPage />} />
          <Route path="packages" element={<PackagesPage />} />
          <Route path="booking" element={<BookingPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="inquire" element={<Navigate to={ROUTES.booking} replace />} />
        </Route>

        {/* 2. Client Lounge (Protected Demo Portal; Guest Gallery Viewer restricted strictly to /client/gallery) */}
        <Route path={ROUTES.clientLogin} element={<ClientLoginPage />} />
        <Route
          path={ROUTES.clientHome}
          element={
            <ProtectedRoute area="client-gallery">
              <ClientLoungeLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <ProtectedRoute area="client">
                <ClientOverviewPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="gallery"
            element={
              <ProtectedRoute area="client-gallery">
                <ClientGalleryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="deliverables"
            element={
              <ProtectedRoute area="client">
                <ClientDeliverablesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="timeline"
            element={
              <ProtectedRoute area="client">
                <ClientTimelinePage />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* 3. Studio Manager (Protected Demo Admin Portal) */}
        <Route path={ROUTES.adminLogin} element={<AdminLoginPage />} />
        <Route
          path={ROUTES.adminHome}
          element={
            <ProtectedRoute area="admin">
              <StudioManagerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<StudioOverviewPage />} />
          <Route path="bookings" element={<StudioBookingsPage />} />
          <Route path="clients" element={<StudioClientsPage />} />
          <Route path="deliveries" element={<StudioDeliveriesPage />} />
        </Route>

        {/* Explicitly supported legacy studio aliases (unknown /studio/* paths fall through to 404) */}
        <Route path="/studio" element={<Navigate to={ROUTES.adminHome} replace />} />
        <Route path="/studio/login" element={<Navigate to={ROUTES.adminLogin} replace />} />
        <Route path="/studio/bookings" element={<Navigate to={ROUTES.adminBookings} replace />} />
        <Route path="/studio/clients" element={<Navigate to={ROUTES.adminClients} replace />} />
        <Route
          path="/studio/deliveries"
          element={<Navigate to={ROUTES.adminDeliveries} replace />}
        />

        {/* Custom 404 Catch-All */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
