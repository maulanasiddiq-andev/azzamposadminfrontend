import { Component, inject, OnInit, signal } from '@angular/core';
import { RecordStatus } from '../../../core/enums/record-status.enum';
import { SubscriptionPlan } from '../../../core/models/subscription/subscription';
import { SubscriptionService } from '../../../core/services/subscription/subscription-service';
import { SubscriptionForm } from '../subscription-form/subscription-form';
import { NavigationService } from '../../../core/services/navigation-service';

@Component({
  imports: [SubscriptionForm],
  selector: 'app-subscription-create',
  styleUrl: './subscription-create.scss',
  templateUrl: './subscription-create.html',
})
export class SubscriptionCreate implements OnInit {
  readonly #subscriptionService = inject(SubscriptionService);
  readonly #navigation = inject(NavigationService);

  readonly plan = signal<Partial<SubscriptionPlan> | null>(null);
  readonly errors = signal<string[]>([]);

  ngOnInit(): void {
    this.#subscriptionService.getFeatures().subscribe((result) => {
      if (result.succeeded) {
        this.plan.set({
          recordStatus: RecordStatus.Active,
          features: result.data.map((f) => ({ ...f, isSelected: false })),
        });
      } else {
        this.errors.set(result.messages);
      }
    });
  }

  onSave(plan: Partial<SubscriptionPlan>) {
    this.#subscriptionService.createSubscription(plan).subscribe((result) => {
      if (result.succeeded) {
        this.#navigation.back('/subscription');
      } else {
        this.errors.set(result.messages);
      }
    });
  }
}