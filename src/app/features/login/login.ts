import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthCardComponent } from '../../shared/auth-card/auth-card';
import { AlertMessageComponent } from '../../shared/alert-message/alert-message';
import { InputFormComponent } from '../../shared/input-form/input-form';
import { ButtonComponent } from '../../shared/button/button';
import { Loading } from '../../shared/loading/loading';
import { AuthService } from '../../core/services/auth-service';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    AuthCardComponent,
    AlertMessageComponent,
    InputFormComponent,
    ButtonComponent,
    Loading,
  ],
  templateUrl: './login.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  #auth = inject(AuthService);
  #router = inject(Router);

  readonly form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: Validators.required }),
    password: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  readonly submitting = signal(false);
  readonly errorMessage = signal('');

  onSubmit(): void {
    if (this.submitting()) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');

    // this.#auth
    //   .login(this.form.getRawValue())
    //   .pipe(finalize(() => this.submitting.set(false)))
    //   .subscribe({
    //     next: (response) => {
    //       if (response.succeeded) {
    //         this.#router.navigateByUrl('/home');
    //       } else {
    //         this.errorMessage.set(response.messages?.[0] ?? 'Login gagal.');
    //       }
    //     },
    //     error: (error: HttpErrorResponse) => {
    //       this.errorMessage.set(
    //         error.status === 0
    //           ? 'Tidak dapat terhubung ke server.'
    //           : (error.error?.messages?.[0] ?? 'Username atau password salah.'),
    //       );
    //     },
    //   });
  }
}