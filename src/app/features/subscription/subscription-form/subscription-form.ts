import { Component, inject, input, OnInit, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { groupByCategory, SubscriptionPlan } from '../../../core/models/subscription/subscription';
import { ButtonComponent } from '../../../shared/button/button';
import { InputFormComponent } from '../../../shared/input-form/input-form';
import { ToggleStatusComponent } from '../../../shared/toggle-status/toggle-status';

@Component({
  imports: [ReactiveFormsModule, InputFormComponent, ButtonComponent, ToggleStatusComponent],
  selector: 'app-subscription-form',
  templateUrl: './subscription-form.html',
})
export class SubscriptionForm implements OnInit {
  readonly #fb = inject(NonNullableFormBuilder);

  readonly plan = input.required<Partial<SubscriptionPlan>>();
  readonly save = output<Partial<SubscriptionPlan>>();

  readonly groups = signal<ReturnType<typeof groupByCategory>>([]);
  readonly selected = signal(new Set<string>());

  form = this.#fb.group({
    nama: ['', Validators.required],
    harga: [0, Validators.required],
    masaAktif: [0, Validators.required],
    isTrial: [false],
    deskripsi: [''],
  });

  ngOnInit(): void {
    const plan = this.plan();

    this.form.patchValue({
      nama: plan.nama ?? '',
      harga: plan.harga ?? 0,
      masaAktif: plan.masaAktif ?? 0,
      isTrial: plan.isTrial ?? false,
      deskripsi: plan.deskripsi ?? '',
    });

    this.groups.set(groupByCategory(plan.features));
    this.selected.set(new Set((plan.features ?? []).filter((f) => f.isSelected).map((f) => f.name)));
  }

  toggleFeature(name: string) {
    this.selected.update((current) => {
      const next = new Set(current);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    const value = this.form.getRawValue();

    this.save.emit({
      ...this.plan(), // keeps id, version and recordStatus
      ...value,
      harga: Number(value.harga),
      masaAktif: Number(value.masaAktif),
      features: (this.plan().features ?? []).map((f) => ({
        ...f,
        isSelected: this.selected().has(f.name),
      })),
    });
  }
}