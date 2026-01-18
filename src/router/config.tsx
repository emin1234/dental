import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HomePage = lazy(() => import('../pages/home/page'));
const ServicesPage = lazy(() => import('../pages/services/page'));
const ServiceDetailPage = lazy(() => import('../pages/service-detail/page'));
const TeamPage = lazy(() => import('../pages/team/page'));
const PricingPage = lazy(() => import('../pages/pricing/page'));
const ContactPage = lazy(() => import('../pages/contact/page'));
const NotFound = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/usluge',
    element: <ServicesPage />,
  },
  {
    path: '/usluge/:slug',
    element: <ServiceDetailPage />,
  },
  {
    path: '/nas-tim',
    element: <TeamPage />,
  },
  {
    path: '/cjenovnik',
    element: <PricingPage />,
  },
  {
    path: '/kontakt',
    element: <ContactPage />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;
