import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Login } from './features/login/login';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'home',
        canActivate: [authGuard],
        component: MainLayout,
        children: [{ path: '', component: Home }]
    },
    {
        path: 'tenant',
        canActivate: [authGuard],
        component: MainLayout,
        loadChildren: () => import('./features/tenant/tenant.routes').then(m => m.routes)
    },
    {
        path: 'subscription',
        canActivate: [authGuard],
        component: MainLayout,
        loadChildren: () => import('./features/subscription/subscription.routes').then(m => m.routes)
    }
];