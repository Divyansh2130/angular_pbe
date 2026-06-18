import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../../../core/api/api-endpoints';
import { ShopApiParameters, ShopApiResponse } from '../models/api-response.model';
import { catchError, map, Observable, throwError } from 'rxjs';
import { ApiResponse } from '../../../core/api/models/api-response.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ShopService {
  private http = inject(HttpClient);

  private readonly endPoint = API_ENDPOINTS.shop;

  fetchProductsList(params: ShopApiParameters): Observable<ShopApiResponse> {
    if (
      params.query['min-price'] &&
      params.query['max-price'] &&
      params.query['min-price'] > params.query['max-price']
    ) {
      params = {
        path: params.path,
        query: {
          ...params.query,
          'min-price': params.query['max-price'],
          'max-price': params.query['min-price'],
        },
      };
    }

    if (params.query.tags && params.query.tags.length > 0) {
      params = {
        path: params.path,
        query: {
          ...params.query,
          tag: params.query.tags,
        },
      };
    }

    return this.http
      .get<
        ApiResponse<ShopApiResponse>
      >(`${environment.apiBaseUrl}${this.endPoint}${params.path && '/' + params.path}`, { params: params.query as any })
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
}
