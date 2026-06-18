import { Component, input } from '@angular/core';
import { ProductsListResponse } from '../../../../features/shop-page/models/api-response.model';
import ProductCard from '../../product-card/product-card';

@Component({
  selector: 'app-product-grid',
  imports: [ProductCard],
  templateUrl: './product-grid.html',
  styleUrl: './product-grid.css',
})
export default class ProductGrid {
  products = input<ProductsListResponse>({ docs: [], page: 1, totalDocs: 0, totalPages: 0 });
}
