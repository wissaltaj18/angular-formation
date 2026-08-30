import { Routes } from '@angular/router';

export const CART_ROUTES: Routes = [
  {
    path: '',
    title: 'Panier',
    loadComponent: () => import('./cart-page/cart-page').then(m => m.CartPage),
  },
];