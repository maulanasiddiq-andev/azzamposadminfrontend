import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { groupByCategory, SubscriptionPlan } from '../../../core/models/subscription/subscription';
import { SubscriptionService } from '../../../core/services/subscription/subscription-service';
import { InfoItem } from '../../../shared/info-item/info-item';
import { InfoItemToggle } from '../../../shared/info-item-toggle/info-item-toggle';

@Component({
  imports: [InfoItem, InfoItemToggle, RouterLink],
  selector: 'app-subscription-detail',
  styleUrl: './subscription-detail.scss',
  templateUrl: './subscription-detail.html',
})
export class SubscriptionDetail implements OnInit {
  readonly #subscriptionService = inject(SubscriptionService);
  readonly #id = inject(ActivatedRoute).snapshot.paramMap.get('id')!;

  readonly subscription = signal<SubscriptionPlan | null>(null);
  readonly groups = computed(() => groupByCategory(this.subscription()?.features));

  ngOnInit(): void {
    this.#subscriptionService.getSubscriptionPlanById(this.#id).subscribe((result) => {
      if (result.succeeded) {
        this.subscription.set(result.data);
      }
    });
  }
}