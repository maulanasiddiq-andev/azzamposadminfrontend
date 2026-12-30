import { ChangeDetectionStrategy, Component, ElementRef, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthCardComponent } from '../../shared/auth-card/auth-card';
import { AlertMessageComponent } from '../../shared/alert-message/alert-message';
import { InputFormComponent } from '../../shared/input-form/input-form';
import { ButtonComponent } from '../../shared/button/button';
import { Loading } from '../../shared/loading/loading';
import { AuthService } from '../../core/services/auth-service';
import { CommonModule } from '@angular/common';
import { LoadingService } from '../../core/services/loading-service';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    AuthCardComponent,
    AlertMessageComponent,
    InputFormComponent,
    ButtonComponent,
    Loading,
    CommonModule
  ],
  templateUrl: './login.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login implements OnInit {
  // private readonly toastr = inject(ToastrService);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly elementRef = inject(ElementRef);
  // private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);
  private readonly loadingScreenService = inject(LoadingService);

  loginForm = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  returnUrl = '/home';
  isBeingLoggedIn = signal(false);
  hidePassword = signal(true);
  failedCount = signal(0);
  needTelegramToLogin = signal(false);
  userTelegram = signal('');
  year: Date = new Date();
  formSubmitted = false;

  loading$: Observable<boolean> = this.loadingScreenService.loading$;

  ngOnInit(): void {
    this.returnUrl = this.activatedRoute.snapshot.queryParams['returnUrl'] || '/home';

    const token = this.activatedRoute.snapshot.queryParams['token'];
    if (token !== undefined && token !== null) {
      this.loginWithToken(token);
    }
  }

  // ngAfterViewInit(): void {
  //   setTimeout(() => {
  //     SetFocusElementByName(this.elementRef, 'username');
  //   }, 2000);
  // }

  get isValidLogin(): boolean {
    return this.loginForm.valid;
  }

  get formValues() {
    return this.loginForm.controls;
  }

  loginWithToken(token: string): void {
    this.isBeingLoggedIn.set(true);
    this.loginForm.disable();

    this.authService.loginWithToken(token).subscribe({
      next: (response) => {
        this.isBeingLoggedIn.set(false);
        if (response.succeeded) {
          if (response.data.isValidLogin) {
            this.authService.setStorageToken(response.data);
            // this.toastr.success('Login Berhasil');
            this.router.navigateByUrl(this.returnUrl);
          }
        } else {
          this.loginForm.enable();
          this.failedCount.update((count) => count + 1);
          if (this.failedCount() >= 3) {
            this.loginForm.disable();
            // this.toastr.warning(ErrorMessage.LoginDisable, '', {
            //   timeOut: 1000
            // });
          }
        }
      },
      error: () => {
        this.isBeingLoggedIn.set(false);
        this.loginForm.enable();
      }
    });
  }

  openTelegramDialog(): void {
    // this.dialog.open(LoginTelegramDialogComponent);
  }

  onSubmit(): void {
    this.formSubmitted = true;
    this.isBeingLoggedIn.set(true);
    this.loginForm.disable();

    this.authService.login(this.loginForm.getRawValue()).subscribe({
      next: (response) => {
        this.isBeingLoggedIn.set(false);
        if (response.succeeded) {
          this.needTelegramToLogin.set(response.data.needTelegramToLogin);

          if (response.data.isValidLogin === true) {
            this.authService.setStorageToken(response.data);
            // this.toastr.success('Login Berhasil');
            this.router.navigateByUrl(this.returnUrl);
          } else if (
            response.data.isValidLogin === false &&
            response.data.needTelegramToLogin === true
          ) {
            this.openTelegramDialog();
          }
        } else {
          this.loginForm.enable();
          this.failedCount.update((count) => count + 1);
          if (this.failedCount() >= 3) {
            this.loginForm.disable();
            // this.toastr.error(ErrorMessage.LoginDisable, '', {
            //   timeOut: 1000
            // });
          }
        }
      },
      error: () => {
        this.isBeingLoggedIn.set(false);
        this.loginForm.enable();
      }
    });
  }
}