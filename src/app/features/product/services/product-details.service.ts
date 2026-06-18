import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { API_ENDPOINTS } from '../../../core/api/api-endpoints';
import { catchError, map, throwError } from 'rxjs';
import { ApiResponse } from '../../../core/api/models/api-response.model';
import { ProductDetails as ProductDetailsModel } from '../models/product-details.model';

@Injectable({
  providedIn: 'root',
})
export default class ProductDetailsService {
  private httpClient = inject(HttpClient);

  getProductDetails(slug: string) {
    return this.httpClient
      .get<
        ApiResponse<ProductDetailsModel>
      >(`${environment.apiBaseUrl}${API_ENDPOINTS.productDetails}/${slug}`)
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
