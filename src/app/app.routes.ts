import { Router, Routes } from '@angular/router';
import { Home } from './features/home/home';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Login } from './features/login/login';
import { authGuard } from './core/guards/auth-guard';
import { inject } from '@angular/core';
import { NavigationService } from './core/services/navigation-service';

export const routes: Routes = [
    {
        path: '',
        redirectTo: () => {
            const router = inject(Router);
            const navigation = inject(NavigationService);

            // restore the last page only when the app has just been opened
            return router.parseUrl((!router.navigated && navigation.lastUrl) || '/home');
        },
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