import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { LocalStorageService } from './local-storage-service';
import { environment } from '../../../environments/environment';
import { AdminToken } from '../models/adminidentity/admin-token';
import { BaseResponse } from '../models/wrappers/base-response';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly localStorage = inject(LocalStorageService);
  private readonly router = inject(Router);
  // private readonly toastr = inject(ToastrService);
  private readonly jwtService = new JwtHelperService();

  private readonly apiUrl = environment.apiUrl + 'AdminToken/';

  private readonly currentUserTokenSource = signal<string | null>(
    this.getStorageToken
  );
  /** Read-only signal for reactive components */
  public readonly currentUserToken = this.currentUserTokenSource.asReadonly();
  /** Kept as an Observable for backward compatibility with existing subscribers */
  public readonly currentUserToken$ = toObservable(this.currentUserToken);

  public readonly isAuthenticatedSignal = computed(() => {
    const token = this.currentUserToken();
    return !!token && !this.jwtService.isTokenExpired(token);
  });

  public get getToken(): string | null {
    return this.currentUserTokenSource();
  }

  public get getStorageToken(): string | null {
    return this.localStorage.getItem('token') ?? null;
  }

  public get getFullName(): string {
    const decodedToken = this.getDecodedToken();
    return decodedToken?.['nama'] ?? '';
  }

  public get getUserId(): string {
    const decodedToken = this.getDecodedToken();
    return decodedToken?.['UserId'] ?? '';
  }

  public get credentials(): Record<string, any> | null {
    return this.getDecodedToken();
  }

  public getOwnerInitials(): string {
    const name = this.getFullName;
    return name && name.length >= 2 ? name.substring(0, 2).toUpperCase() : '';
  }

  public get isAuthenticated(): boolean {
    const token = this.getStorageToken;
    return !!token && !this.jwtService.isTokenExpired(token);
  }

  public isAuthorized(
    authorizationType: string,
    allowedData: string[] | null
  ): boolean {
    if (!allowedData || allowedData.length === 0) {
      return true;
    }

    const decodeToken = this.getDecodedToken();
    if (!decodeToken) {
      return false;
    }

    if (authorizationType === 'Role') {
      const roles = decodeToken['role'];
      if (!roles || roles.length === 0) return false;
      return allowedData.some((a) => roles.includes(a));
    }

    if (authorizationType === 'Permission') {
      const permissions = decodeToken['moduls'];
      if (!permissions || permissions.length === 0) return false;
      return allowedData.some((a) => permissions.includes(a));
    }

    return false;
  }

  public login(values: {
    username: string;
    password: string;
  }): Observable<BaseResponse<AdminToken>> {
    return this.http.post<BaseResponse<AdminToken>>(`${this.apiUrl}`, values);
  }

  public loginWithToken(token: string): Observable<BaseResponse<AdminToken>> {
    const params = new HttpParams().set('token', token);
    return this.http.get<BaseResponse<AdminToken>>(
      `${this.apiUrl}tokenlogin`,
      { params }
    );
  }

  public forgotPassword(username: string): Observable<BaseResponse<string>> {
    return this.http.get<BaseResponse<string>>(
      `${this.apiUrl}reset-password-link/${encodeURIComponent(username)}`
    );
  }

  public resetPassword(values: {
    token: string;
    password: string;
    passwordConfirmation: string;
  }): Observable<BaseResponse<unknown>> {
    return this.http.put<BaseResponse<unknown>>(
      `${this.apiUrl}change-password/${encodeURIComponent(values.token)}`,
      values
    );
  }

  public logout(): void {
    this.setStorageToken(null);
    // this.toastr.clear();
    // this.toastr.info('User Logged Out');
    this.router.navigateByUrl('/login');
  }

  private get getStorageRefreshToken(): string | null {
    return this.localStorage.getItem('refreshToken') ?? null;
  }

  public tryRefreshingToken(isReload = false): void {
    const jwtToken = this.getStorageToken ?? '';
    const refreshToken = this.getStorageRefreshToken ?? '';

    this.http
      .post<BaseResponse<AdminToken>>(`${this.apiUrl}refreshtoken`, {
        refreshToken,
        token: jwtToken,
      })
      .pipe(
        tap((result) => {
          if (result.succeeded) {
            this.setStorageToken(result.data);
            if (isReload) {
              location.reload();
            }
          } else {
            this.logout();
            // this.toastr.error('Refresh Token Issue!', '', { timeOut: 1000 });
          }
        }),
        catchError(() => {
          // this.toastr.error('Refresh Token Issue!', '', { timeOut: 1000 });
          this.logout();
          return of(null);
        })
      )
      .subscribe();
  }

  private setToken(token: string | null): void {
    this.currentUserTokenSource.set(token);
  }

  public setStorageToken(data: AdminToken | null): void {
    if (data?.token && data.token.length > 0) {
      this.localStorage.clear();
      sessionStorage.clear();

      this.localStorage.setItem('token', data.token);
      this.localStorage.setItem('refreshToken', data.refreshToken);
      this.setToken(data.token);
    } else {
      this.localStorage.removeItem('token');
      this.localStorage.removeItem('refreshToken');
      this.setToken(null);
    }
  }

  private getDecodedToken(): Record<string, any> | null {
    const token = this.getStorageToken;
    if (!token) {
      return null;
    }
    return this.jwtService.decodeToken(token);
  }

  public loadCurrentUser(): Observable<string | null> {
    const token = this.getStorageToken;
    this.setToken(token);
    return of(token);
  }
}