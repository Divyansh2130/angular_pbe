import { Component, input } from '@angular/core';
import {
  ProductGridHeaderSortByOption,
  ProductGridHeaderSortByOptions,
} from '../product-grid.models';

@Component({
  selector: 'app-product-grid-header',
  imports: [],
  templateUrl: './product-grid-header.html',
  styleUrl: './product-grid-header.css',
})
export default class ProductGridHeader {
  math = Math;
  sortOptions: ProductGridHeaderSortByOption[] = ProductGridHeaderSortByOptions;

  containerTitle = input.required<string>();
  totalProducts = input.required<number>();
  page = input.required<number>();
  pageSize = input.required<number>();
  sortBy = input<ProductGridHeaderSortByOption>({ title: 'Relevance', value: 'relevance' });
  onSortByChange = input.required<(option: ProductGridHeaderSortByOption) => void>();
}
