import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { AsyncPipe, KeyValuePipe } from '@angular/common';
import BreadcrumbNavigation from '../../shared/ui/breadcrumb-navigation/breadcrumb-navigation';
import { ProductGallery } from './components/product-gallery/product-gallery';
import { ProductInfo } from './components/product-info/product-info';
import { VariantSelector } from './components/variant-selector/variant-selector';
import { AddToCartSection } from './components/add-to-cart-section/add-to-cart-section';
import { MobileStickyBar } from './components/mobile-sticky-bar/mobile-sticky-bar';
import { AccordionSection } from './components/accordion-section/accordion-section';
import { ReviewsSection } from './components/reviews-section/reviews-section';
import {
  ProductDetails as ProductDetailsModel,
  VariantSummary,
} from './models/product-details.model';
import { MOCK_PRODUCT, MOCK_REVIEWS, pickDefaultVariant } from './product-details.mock';
import ProductDetailsService from './services/product-details.service';
import { ActivatedRoute } from '@angular/router';
import { catchError, map, Observable, of, startWith, tap } from 'rxjs';
import { ViewState } from '../../core/api/models/view-state.model';
import { Spinner } from '../../shared/ui/loaders/spinner/spinner';

@Component({
  standalone: true,
  selector: 'app-product-details',
  imports: [
    KeyValuePipe,
    BreadcrumbNavigation,
    ProductGallery,
    ProductInfo,
    VariantSelector,
    AddToCartSection,
    MobileStickyBar,
    AccordionSection,
    ReviewsSection,
    AsyncPipe,
    Spinner,
  ],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export default class ProductDetails implements OnInit {
  protected readonly Object$ = Object;
  private productDetailsService = inject(ProductDetailsService);
  private activatedRoute = inject(ActivatedRoute);

  protected readonly product = signal<ProductDetailsModel | null>(null);

  protected fetchedData$: Observable<ViewState<ProductDetailsModel>> | null = null;

  protected readonly reviews = MOCK_REVIEWS; // TODO: Replace with real reviews from API

  protected readonly selectedSku = signal<string>(pickDefaultVariant(MOCK_PRODUCT.variants).sku);

  protected readonly selectedVariant = computed<VariantSummary>(() => {
    if (!this.product()) return {} as VariantSummary;

    const variants = this.product()?.variants ?? [];
    return variants.find((v) => v.sku === this.selectedSku()) ?? variants[0];
  });

  protected readonly galleryImages = computed(() => {
    const p = this.product();
    if (!p) return [];

    const variantImages = this.selectedVariant().images;
    if (variantImages && variantImages.length > 0) return variantImages;
    return p.thumbnail ? [p.thumbnail] : [];
  });

  protected readonly descriptionText = computed<string>(() => {
    const variantDesc = this.extractRichText(this.selectedVariant().description?.root);
    if (variantDesc) return variantDesc;
    return this.extractRichText(this.product()?.description?.root) ?? this.product()?.title ?? '';
  });

  ngOnInit(): void {
    const slug = this.activatedRoute.snapshot.paramMap.get('slug');
    if (!slug) {
      console.error('Product slug not found in route');
      return;
    }

    this.fetchedData$ = this.productDetailsService.getProductDetails(slug).pipe(
      tap((data) => {
        this.product.set(data);
      }),

      map((data) => ({
        data,
        loading: false,
        error: null,
      })),

      startWith({
        loading: true,
        error: null,
        data: null,
      }),

      catchError((error) =>
        of({
          error: error.message ?? 'Something went wrong',
          loading: false,
          data: null,
        }),
      ),
    );
  }

  private extractRichText(node: any): string {
    if (!node) return '';
    if (typeof node.text === 'string') return node.text;
    if (Array.isArray(node.children)) {
      return node.children
        .map((c: any) => this.extractRichText(c))
        .filter(Boolean)
        .join(' ')
        .trim();
    }
    return '';
  }

  protected readonly breadcrumbs = computed(() => {
    const p = this.product();
    if (!p) return [];

    return [
      { label: p.category.title, url: `/shop/${p.category.slug}` },
      { label: p.title, url: null },
    ];
  });

  protected onVariantSelected(sku: string): void {
    this.selectedSku.set(sku);
  }

  protected onAddToCart(payload: { sku: string; quantity: number }): void {
    // TODO: integrate cart store
    console.log('Add to cart', payload);
  }

  protected onNotifyMe(sku: string): void {
    // TODO: integrate notify-me flow
    console.log('Notify me', sku);
  }

  protected onMobileAdd(): void {
    this.onAddToCart({ sku: this.selectedSku(), quantity: 1 });
  }

  protected getValidAttributes(
    attributes?: Record<string, string | null | undefined>,
  ): Record<string, string> {
    const validAttributes: Record<string, string> = {};

    for (const [key, value] of Object.entries(attributes ?? {})) {
      if (value) validAttributes[key] = value;
    }

    return validAttributes;
  }
}
