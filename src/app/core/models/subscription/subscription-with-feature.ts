export class SubscriptionPlanWithFeature {
    subscriptionPlanId: string = 'tempId';
    nama: string;
    features: SubscriptionFeature[] = [];
}

class SubscriptionFeature {
  category: string;
  feature: string;
  name: string;
  isSelected: boolean;
}