import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { HomeData } from '../models/api-response.model';
import { environment } from '../../../../environments/environment';
import { ApiResponse } from '../../../core/api/models/api-response.model';
import { API_ENDPOINTS } from '../../../core/api/api-endpoints';

@Injectable()
export class HomeApiService {
  private http = inject(HttpClient);

  private readonly endPoint = API_ENDPOINTS.home;

  fetchHomeData(): Observable<HomeData> {
    return this.http.get<ApiResponse<HomeData>>(`${environment.apiBaseUrl}${this.endPoint}`).pipe(
      map((response) => {
        if (response.success) return response.data;

        throw new Error(response.message);
      }),
      catchError((err) => {
        return throwError(() => new Error(err?.error?.message ?? 'Something went wrong'));
      }),
    );
  }
}
