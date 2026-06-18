import { Routes } from '@angular/router';
import { shopMatcher } from './core/routing/matchers/shop.matcher';
import { authGuard } from './core/routing/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home-page/home-page'),
    title: 'Shopco',
  },
  {
    path: 'account',
    loadComponent: () => import('./features/user-account/user-account'),
    title: 'Account | Shopco',
    canActivate: [authGuard],
    children: [
      { path: '', loadComponent: () => import('./features/user-account/profile/profile') },
      { path: 'cart', loadComponent: () => import('./features/user-account/cart/cart') },
    ],
  },
  {
    path: 'a',
    loadComponent: () => import('./features/auth/auth'),
    children: [
      { path: 'login', loadComponent: () => import('./features/auth/login/login') },
      { path: 'signup', loadComponent: () => import('./features/auth/signup/signup') },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },
  {
    path: 'products/:slug',
    loadComponent: () => import('./features/product/product-details'),
  },
  {
    matcher: shopMatcher,
    loadComponent: () => import('./features/shop-page/shop'),
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found'),
    title: 'Page Not Found',
    data: {
      hideFooter: true,
    },
  },
];
