import { Component, computed, inject, signal } from '@angular/core';
import { SubscriptionService } from '../../../core/services/subscription/subscription-service';
import { ActivatedRoute } from '@angular/router';
import { SubscriptionPlanWithFeature } from '../../../core/models/subscription/subscription-with-feature';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputFormComponent } from '../../../shared/input-form/input-form';
import { ButtonComponent } from '../../../shared/button/button';
import { Location } from '@angular/common';

interface FeatureItem {
  index: number;
  feature: string;
}

interface FeatureGroup {
  category: string;
  items: FeatureItem[];
}

@Component({
  imports: [ReactiveFormsModule, InputFormComponent, ButtonComponent],
  selector: 'app-subscription-edit',
  styleUrl: './subscription-edit.scss',
  templateUrl: './subscription-edit.html',
})
export class SubscriptionEdit {
  readonly #subscriptionService = inject(SubscriptionService);
  readonly #fb = inject(NonNullableFormBuilder);
  readonly #location = inject(Location);

  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');

  subscription = signal<SubscriptionPlanWithFeature | null>(null);
  groups = signal<FeatureGroup[]>([]);

  form = this.#fb.group({
    nama: ['', Validators.required],
    features: this.#fb.array([this.#fb.group({ isSelected: false })].slice(0, 0)),
  });

  ngOnInit(): void {
    this.subscription.set(null);
  }

  ngAfterViewInit(): void {
    if (this.id) {
      this.getSubscriptionById(this.id);
    }
  }

  getSubscriptionById(id: string) {
    this.#subscriptionService.getSubscriptionPlanByIdWithFeature(id)
      .subscribe((result) => {
        if (result.succeeded) {
          this.subscription.set(result.data);
          this.buildForm(result.data)
        }
      });
  }

  private buildForm(plan: SubscriptionPlanWithFeature) {
    const array = this.form.controls.features;
    array.clear();

    const map = new Map<string, FeatureItem[]>();

    plan.features.forEach((f, index) => {
      array.push(this.#fb.group({ isSelected: f.isSelected }));

      const list = map.get(f.category) ?? [];
      list.push({ index, feature: f.feature });
      map.set(f.category, list);
    });

    this.groups.set(
      Array.from(map, ([category, items]) => ({ category, items }))
    );

    this.form.patchValue({ nama: plan.nama });
    this.form.markAsPristine();
  }

  groupedFeatures = computed(() => {
    const groups = new Map<string, string[]>();

    for (const { category, feature } of this.subscription()?.features ?? []) {
      const list = groups.get(category);

      if (!list) {
        groups.set(category, [feature]);
      } else if (list[list.length - 1] !== feature) {
        list.push(feature);
      }
    }

    return Array.from(groups, ([category, features]) => ({ category, features }));
  });

  onSubmit() {
    const plan = this.subscription();
    if (!plan || this.form.invalid) return;

    const { nama, features } = this.form.getRawValue();

    const payload: SubscriptionPlanWithFeature = {
      ...plan,
      nama,
      features: plan.features.map((f, i) => ({
        ...f,
        isSelected: features[i].isSelected,
      })),
    };

    this.#subscriptionService.updateFeatures(this.id!, payload).subscribe((res) => {
      if (res.succeeded) {
        this.#location.back();
      }
    })
  }
}
