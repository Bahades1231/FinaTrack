import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {

  menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: 'dashboard',
      route: '/dashboard'
    },
    {
      label: 'Transacciones',
      icon: 'swap_horiz',
      route: '/transactions'
    },
    {
      label: 'Categorías',
      icon: 'category',
      route: '/categories'
    },
    {
      label: 'Presupuestos',
      icon: 'account_balance_wallet',
      route: '/budgets'
    },
    {
      label: 'Reportes',
      icon: 'bar_chart',
      route: '/reports'
    }
  ];

}