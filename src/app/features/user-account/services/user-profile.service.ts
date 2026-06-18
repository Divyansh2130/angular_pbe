import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { API_ENDPOINTS } from '../../../core/api/api-endpoints';
import { catchError, map, throwError } from 'rxjs';
import { ApiResponse } from '../../../core/api/models/api-response.model';
import { UserProfile } from '../models/user-profile.model';

@Injectable({
  providedIn: 'root',
})
export class UserProfileService {
  private httpClient = inject(HttpClient);

  getUserProfileData() {
    return this.httpClient
      .get<ApiResponse<UserProfile>>(`${environment.apiBaseUrl}${API_ENDPOINTS.userProfile}`)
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
}
