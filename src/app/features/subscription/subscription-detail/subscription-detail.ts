import { Component, inject, signal } from '@angular/core';
import { SubscriptionService } from '../../../core/services/subscription/subscription-service';
import { ActivatedRoute } from '@angular/router';
import { SubscriptionPlan } from '../../../core/models/subscription/subscription';
import { InfoItem } from '../../../shared/info-item/info-item';
import { InfoItemToggle } from '../../../shared/info-item-toggle/info-item-toggle';

@Component({
  imports: [InfoItem, InfoItemToggle],
  selector: 'app-subscription-detail',
  styleUrl: './subscription-detail.scss',
  templateUrl: './subscription-detail.html',
})
export class SubscriptionDetail {
  readonly #subscriptionService = inject(SubscriptionService);
  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');

  subscription = signal<SubscriptionPlan | null>(null);

  ngOnInit(): void {
    this.subscription.set(null);
  }

  ngAfterViewInit(): void {
    if (this.id) {
      this.getSubscriptionById(this.id);
    }
  }

  getSubscriptionById(id: string) {
    this.#subscriptionService.getSubscriptionPlanById(id)
      .subscribe((result) => {
        console.log(result.data)
        if (result.succeeded) {
          this.subscription.set(result.data);
        }
      });
  }
}
