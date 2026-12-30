import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from '../../../shared/button/button';
import { InputFormComponent } from '../../../shared/input-form/input-form';
import { SubscriptionService } from '../../../core/services/subscription/subscription-service';
import { RecordStatus } from '../../../core/enums/record-status.enum';
import { SubscriptionPlan } from '../../../core/models/subscription/subscription';
import { Location } from '@angular/common';
import { ToggleStatusComponent } from '../../../shared/toggle-status/toggle-status';

@Component({
  imports: [ReactiveFormsModule, InputFormComponent, ButtonComponent, ToggleStatusComponent],
  selector: 'app-subscription-create',
  styleUrl: './subscription-create.scss',
  templateUrl: './subscription-create.html',
})
export class SubscriptionCreate {
  readonly #subscriptionService = inject(SubscriptionService);
  readonly #fb = inject(NonNullableFormBuilder);
  readonly #location = inject(Location);

  form = this.#fb.group({
    subscriptionPlanId: [''],
    nama: ['', Validators.required],
    harga: [0, Validators.required],
    masaAktif: [0, Validators.required],
    isTrial: [false],
    features: [[]],
    version: [0],
    deskripsi: [''],
    recordStatus: [RecordStatus.Active],
    createdTime: [new Date()],
    modifiedTime: [new Date()],
    createdBy: [''],
    modifiedBy: ['']
  });

  onSubmit() {
    if (this.form.valid) {
      this.#subscriptionService.createSubscription(this.form.value as SubscriptionPlan).subscribe(response => {
        if (response.succeeded) {
          console.log('Succeed')
          this.form.reset();
        }
      })
    }
  }

  get fC() { return this.form.controls; }
}
