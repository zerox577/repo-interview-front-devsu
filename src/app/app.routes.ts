import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout.component').then(
        (c) => c.MainLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/home.component').then(
            (c) => c.HomeComponent,
          ),
      },
      {
        path: 'product/new',
        loadComponent: () =>
          import('./features/product-form/product-form.component').then(
            (c) => c.ProductFormComponent,
          ),
      },
      {
        path: 'product/:id/edit',
        loadComponent: () =>
          import('./features/product-form/product-form.component').then(
            (c) => c.ProductFormComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
