import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../../../core/api/api-endpoints';
import { environment } from '../../../../environments/environment';
import { ApiResponse } from '../../../core/api/models/api-response.model';
import { LoginResponse, TokenVerificationResponse } from '../types/api-contracts.types';
import { catchError, map, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  private http = inject(HttpClient);

  loginUserService({ email, password }: { email: string; password: string }) {
    return this.http
      .post<
        ApiResponse<LoginResponse>
      >(`${environment.apiBaseUrl}${API_ENDPOINTS.login}`, { email, password })
      .pipe(
        map((response) => {
          if (response.success) return response.data;

          throw new Error(response.message);
        }),
        catchError((err) => {
          return throwError(() => new Error(err?.error?.message ?? 'Something went wrong'));
        }),
      );
  }

  verifyUserToken() {
    return this.http
      .get<
        ApiResponse<TokenVerificationResponse>
      >(`${environment.apiBaseUrl}${API_ENDPOINTS.verifyToken}`)
      .pipe(
        map((res) => {
          if (res.success) return res.data;

          throw new Error(res.message);
        }),
        catchError((err) => {
          return throwError(() => new Error(err?.error?.message ?? 'Something went wrong'));
        }),
      );
  }

  signoutUser() {
    return this.http
      .post<
        ApiResponse<null>
      >(`${environment.apiBaseUrl}${API_ENDPOINTS.signout}`, {}, { withCredentials: true })
      .pipe(
        map((res) => {
          if (res.success) return true;

          throw new Error(res.message ?? 'Failed to sign out');
        }),
        catchError((err) => {
          return throwError(() => new Error(err?.error?.message ?? 'Failed to sign out'));
        }),
      );
  }
}
