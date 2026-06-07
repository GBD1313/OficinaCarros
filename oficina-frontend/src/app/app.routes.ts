import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Customer } from './pages/customer/customer';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    {
        path: 'dashboard',
        component: Dashboard,
    },
    {
        path: 'customers',
        component: Customer,
    },
];
