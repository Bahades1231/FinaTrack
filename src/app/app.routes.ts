import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        title: 'Dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard')
            .then(m => m.Dashboard)
      },
      {
        path: 'transactions',
        title: 'Transacciones',
        loadComponent: () =>
          import('./features/transactions/transactions')
            .then(m => m.Transactions)
      },
      {
        path: 'categories',
        title: 'Categorías',
        loadComponent: () =>
          import('./features/categories/categories')
            .then(m => m.Categories)
      },
      {
        path: 'budgets',
        title: 'Presupuestos',
        loadComponent: () =>
          import('./features/budgets/budgets')
            .then(m => m.Budgets)
      },
      {
        path: 'reports',
        title: 'Reportes',
        loadComponent: () =>
          import('./features/reports/reports')
            .then(m => m.Reports)
      },
      {
        path: 'settings',
        title: 'Configuración',
        loadComponent: () =>
          import('./features/settings/settings')
            .then(m => m.Settings)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];