import { useEffect } from 'react';
import { useLocation, useNavigate, useRoutes } from 'react-router-dom';
import { routeConfig } from '@/router/config';

export const navigatePromise = Promise.resolve();

interface AppRoutesProps {
  externalNavigate?: (path: string) => void;
  navigatePromise?: Promise<unknown>;
}

export function AppRoutes({
  externalNavigate = window.REACT_APP_NAVIGATE,
  navigatePromise: pendingNavigation = navigatePromise,
}: AppRoutesProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const routes = useRoutes(routeConfig);

  useEffect(() => {
    window.REACT_APP_NAVIGATE = (path: string) => {
      void pendingNavigation.then(() => navigate(path));
      externalNavigate?.(path);
    };

    return () => {
      window.REACT_APP_NAVIGATE = externalNavigate;
    };
  }, [externalNavigate, navigate, pendingNavigation]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return routes;
}
