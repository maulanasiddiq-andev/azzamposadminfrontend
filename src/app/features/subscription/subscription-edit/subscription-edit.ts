import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SubscriptionPlan } from '../../../core/models/subscription/subscription';
import { SubscriptionService } from '../../../core/services/subscription/subscription-service';
import { SubscriptionForm } from '../subscription-form/subscription-form';
import { NavigationService } from '../../../core/services/navigation-service';

@Component({
  imports: [SubscriptionForm],
  selector: 'app-subscription-edit',
  styleUrl: './subscription-edit.scss',
  templateUrl: './subscription-edit.html',
})
export class SubscriptionEdit implements OnInit {
  readonly #subscriptionService = inject(SubscriptionService);
  readonly #id = inject(ActivatedRoute).snapshot.paramMap.get('id')!;
  readonly #navigation = inject(NavigationService);

  readonly plan = signal<Partial<SubscriptionPlan> | null>(null);
  readonly errors = signal<string[]>([]);

  ngOnInit(): void {
    this.#subscriptionService.getSubscriptionPlanByIdWithFeature(this.#id).subscribe((result) => {
      if (result.succeeded) {
        this.plan.set(result.data);
      } else {
        this.errors.set(result.messages);
      }
    });
  }

  onSave(plan: Partial<SubscriptionPlan>) {
    this.#subscriptionService.updateSubscription(this.#id, plan).subscribe((result) => {
      if (result.succeeded) {
        this.#navigation.back('/subscription');
      } else {
        this.errors.set(result.messages);
      }
    });
  }
}