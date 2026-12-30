import { BaseModel } from '../base-model';

export class SubscriptionPlan extends BaseModel {
    subscriptionPlanId: string = 'tempId';
    nama: string;
    isTrial: boolean;
    harga: number;
    masaAktif: number;
    features: any = [];
}