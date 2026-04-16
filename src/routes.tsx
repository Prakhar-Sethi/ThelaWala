import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import HomePage from './pages/index';

const isDevelopment = import.meta.env.MODE === 'development';
const NotFoundPage = isDevelopment
  ? lazy(() => import('../dev-tools/src/PageNotFound'))
  : lazy(() => import('./pages/_404'));

const VendorSignupPage = lazy(() => import('./pages/vendor-signup'));
const VendorSetupPage  = lazy(() => import('./pages/vendor-setup'));
const DashboardPage    = lazy(() => import('./pages/dashboard'));
const StallPage        = lazy(() => import('./pages/stall/[id]'));

export const routes: RouteObject[] = [
  { path: '/',               element: <HomePage /> },
  { path: '/vendor-signup',  element: <VendorSignupPage /> },
  { path: '/vendor-setup',   element: <VendorSetupPage /> },
  { path: '/dashboard',      element: <DashboardPage /> },
  { path: '/stall/:id',      element: <StallPage /> },
  { path: '*',               element: <NotFoundPage /> },
];

export type Path = '/' | '/vendor-signup' | '/vendor-setup' | '/dashboard';
export type Params = Record<string, string | undefined>;
