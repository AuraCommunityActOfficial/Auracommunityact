import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import {
  buildStructuredData,
  ORGANIZATION,
  PAGE_SEO,
} from './data/siteData';

export const PRERENDER_ROUTES = [
  '/',
  '/about/',
  '/projects/',
  '/services/',
  '/contact/',
  '/government-registration/',
  '/privacy-policy/',
  '/terms-of-use/',
  '/404',
] as const;

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  );
}

export { buildStructuredData, ORGANIZATION, PAGE_SEO };
