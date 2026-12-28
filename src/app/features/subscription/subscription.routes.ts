import { Routes } from '@angular/router';
import { SubscriptionList } from './subscription-list/subscription-list';
import { SubscriptionDetail } from './subscription-detail/subscription-detail';
import { SubscriptionEdit } from './subscription-edit/subscription-edit';
import { SubscriptionCreate } from './subscription-create/subscription-create';

export const routes: Routes = [
    {
        path: '',
        component: SubscriptionList
    },
    {
        path: 'create',
        component: SubscriptionCreate
    },
    {
        path: ':id',
        component: SubscriptionDetail
    },
    {
        path: ':id/edit',
        component: SubscriptionEdit
    },
];