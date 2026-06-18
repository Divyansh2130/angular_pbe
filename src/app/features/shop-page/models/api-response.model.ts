import { FilterObject } from '../../../shared/ui/filters/filters.types';
import { ProductGridHeaderSortByOption } from '../../../shared/ui/product-grid-container/product-grid.models';
import { BaseProductDetails } from '../../product/models/product.model';

export interface ShopApiParameters {
  query: ShopQueryParams;
  path: string;
}

export interface ShopQueryParams {
  q?: string;
  audience?: string[];
  tags?: string[];
  tag?: string[];
  'sort-by'?: ProductGridHeaderSortByOption['value'];
  limit?: number;
  page?: number;
  categories?: string[];
  brand?: string[];
  rating?: number;
  'min-price'?: number;
  'max-price'?: number;
}

export interface ShopProduct extends BaseProductDetails {}

export interface ProductsListResponse {
  docs: ShopProduct[];
  page: number;
  totalDocs: number;
  totalPages: number;
}

export interface ShopApiResponse {
  products: ProductsListResponse;
  filters: FilterObject[];
}
