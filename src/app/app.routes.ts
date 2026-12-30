import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { LoadingLayout } from './layouts/loading-layout/loading-layout';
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
        component: Home
    },
    {
        path: 'tenant',
        canActivate: [authGuard],
        component: LoadingLayout,
        loadChildren: () => import('./features/tenant/tenant.routes').then(m => m.routes)
    },
    {
        path: 'subscription',
        canActivate: [authGuard],
        component: LoadingLayout,
        loadChildren: () => import('./features/subscription/subscription.routes').then(m => m.routes)
    }
];
