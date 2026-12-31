import { BaseModel } from '../base-model';

export class SubscriptionFeature {
  category: string;
  feature: string;
  name: string;
  isSelected: boolean;
}

export class SubscriptionPlan extends BaseModel {
  subscriptionPlanId: string;
  nama: string;
  isTrial: boolean;
  harga: number;
  masaAktif: number;
  /** null on the list page */
  features: SubscriptionFeature[] | null;
}

export function groupByCategory(features: SubscriptionFeature[] | null | undefined) {
  const map = new Map<string, SubscriptionFeature[]>();

  for (const feature of features ?? []) {
    map.set(feature.category, [...(map.get(feature.category) ?? []), feature]);
  }

  return Array.from(map, ([category, items]) => ({ category, items }));
}