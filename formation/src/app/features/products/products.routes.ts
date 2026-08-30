import { Routes } from '@angular/router';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    title: 'Produits',
    loadComponent: () => import('./product-list/product-list').then(m => m.ProductList),
  },
  {
    path: ':id',
    title: 'Détail produit',
    loadComponent: () => import('./product-detail/product-detail').then(m => m.ProductDetail),
  },
];