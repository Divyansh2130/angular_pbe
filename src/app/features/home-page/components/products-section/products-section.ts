import { Component, input } from '@angular/core';
import { Product } from '../../../product/models/product.model';
import ProductCard from '../../../../shared/ui/product-card/product-card';
import { RouterLink } from "@angular/router";

@Component({
  standalone: true,
  selector: 'home-products-section',
  imports: [ProductCard, RouterLink],
  template: `
<h2 class="section-title text-center">
  {{ title() }}
</h2>

<div class="flex w-full h-max gap-4 md:gap-6 xl:gap-8 snap-x snap-mandatory overflow-x-auto hide-scrollbar">
  @for (product of data(); track product.id) {
    <app-product-card
      [data]="product"
      class="snap-start shrink-0 w-[calc((100%-1rem)/2)] ssm:w-[calc((100%-1.5rem*2)/3)] lg:w-[calc((100%-2rem*3)/4)]"
    />
  }
</div>

<div class="flex justify-center">
  <a [routerLink]="link()" [queryParams]="queryParams()" class="btn-outline--primary vsm:min-w-56">
    View All
  </a>
</div>
  `,
  styles: `
  :host {
    overflow-x: hidden;
  }
  `,
})
export default class ProductSectionComponent {
  readonly data = input<Product[]>([]);
  readonly title = input.required<string>();
  readonly link = input.required<string>();
  readonly queryParams = input<Record<string, any>>({});
  readonly imageLoading = input<'lazy' | 'eager'>('lazy');
}
