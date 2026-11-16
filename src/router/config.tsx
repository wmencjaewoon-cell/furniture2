import type { RouteObject } from 'react-router-dom';
import HomePage from '@/pages/home/page';
import PortfolioPage from '@/pages/portfolio/page';
import BrandPage from '@/pages/brand/page';
import ContactPage from '@/pages/contact/page';
import NotFound from '@/pages/NotFound';

export const routeConfig: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '/home', element: <HomePage /> },
  { path: '/portfolio', element: <PortfolioPage /> },
  { path: '/brand', element: <BrandPage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '*', element: <NotFound /> },
];
