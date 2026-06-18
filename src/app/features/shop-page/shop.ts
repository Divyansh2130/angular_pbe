import { Component, OnInit, signal } from '@angular/core';
import BreadcrumbNavigation from '../../shared/ui/breadcrumb-navigation/breadcrumb-navigation';
import { BreadcrumbItem } from '../../shared/ui/breadcrumb-navigation/breadcrumb.model';
import { ActivatedRoute, Params, Router } from '@angular/router';
import {
  ProductsListResponse,
  ShopApiParameters,
  ShopApiResponse,
  ShopQueryParams,
} from './models/api-response.model';
import { ShopService } from './services/shop-api.service';
import { catchError, combineLatest, map, Observable, of, startWith, tap } from 'rxjs';
import { ViewState } from '../../core/api/models/view-state.model';
import { AsyncPipe } from '@angular/common';
import ProductGrid from '../../shared/ui/product-grid-container/product-grid/product-grid';
import ProductGridHeader from '../../shared/ui/product-grid-container/product-grid-header/product-grid-header';
import {
  ProductGridHeaderSortByOption,
  ProductGridHeaderSortByOptions,
} from '../../shared/ui/product-grid-container/product-grid.models';
import ProductGridNavigation from '../../shared/ui/product-grid-container/product-grid-navigation/product-grid-navigation';
import { FilterObject } from '../../shared/ui/filters/filters.types';
import { FilterComponent } from '../../shared/ui/filters/filters';
import { Spinner } from '../../shared/ui/loaders/spinner/spinner';

@Component({
  selector: 'app-shop',
  imports: [
    BreadcrumbNavigation,
    AsyncPipe,
    ProductGrid,
    ProductGridHeader,
    ProductGridNavigation,
    FilterComponent,
    Spinner,
  ],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export default class Shop implements OnInit {
  math = Math;

  defaultBaseBreadcrumb: BreadcrumbItem = { label: 'Shop', url: '/shop' };

  breadcrumbItems = signal<BreadcrumbItem[]>([]);
  defaultParameters = { query: { limit: 12, page: 1 }, path: '' };
  params = signal<ShopApiParameters>({ ...this.defaultParameters });

  fetchData: Observable<ViewState<ShopApiResponse>> | null = null;

  productsList = signal<ProductsListResponse>({ docs: [], page: 1, totalDocs: 0, totalPages: 1 });
  filters = signal<FilterObject[]>([]);

  // Product Grid Header Inputs
  containerTitle = signal<string>('Products');
  sortBy = signal<ProductGridHeaderSortByOption>({ title: 'Relevance', value: 'relevance' });
  // Selected filters state
  selectedFilters = signal<Record<string, any>>({});
  disableFilters = signal<boolean>(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private shopService: ShopService,
  ) {}

  ngOnInit(): void {
    combineLatest([this.route.paramMap, this.route.queryParamMap]).subscribe(
      ([params, queryParams]: [Params, Params]) => {
        let title = 'Products';

        queryParams = queryParams['params'];
        params = params['params'];

        // Reset state
        this.params.set({ ...this.defaultParameters });
        this.productsList.set({ docs: [], page: 1, totalDocs: 0, totalPages: 0 });
        this.breadcrumbItems.set([this.defaultBaseBreadcrumb]);

        const page = queryParams['page'] ?? this.defaultParameters.query.page;
        const limit = queryParams['limit'] ?? this.defaultParameters.query.limit;
        const query = queryParams['search'] ?? undefined;
        const sortByParam = queryParams['sort-by'] ?? undefined;
        const audience = queryParams['audience'] ?? undefined;
        const tags = queryParams['tags'] ?? queryParams['tag'] ?? undefined;
        const categories = queryParams['category'] ?? undefined;
        const brands = queryParams['brand'] ?? undefined;
        const rating = queryParams['rating'] ?? undefined;
        const minPriceParam = queryParams['min-price'] ?? undefined;
        const maxPriceParam = queryParams['max-price'] ?? undefined;
        // Route path paramters
        const category = params['categoryPath'];

        if (category) {
          this.params.set({ ...this.params(), path: category });

          const categoryParts = category.split('/');

          const formatLabel = (value: string) =>
            value.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

          const categoryBreadcrumbs = categoryParts.map((part: string, index: number) => {
            const path = categoryParts.slice(0, index + 1).join('/');

            return {
              label: formatLabel(part),
              url: index === categoryParts.length - 1 ? null : `/shop/${path}`,
            };
          });

          this.breadcrumbItems.set([this.defaultBaseBreadcrumb, ...categoryBreadcrumbs]);

          // Set page title
          title = formatLabel(categoryParts[categoryParts.length - 1]);
        }

        if (query) {
          this.params.set({ ...this.params(), query: { ...this.params().query, q: query } });
          this.breadcrumbItems.set([
            ...this.breadcrumbItems(),
            { label: 'Search', url: null },
            { label: query, url: null },
          ]);
          title = `Search results for "${query}"`;
        }

        if (audience) {
          const audienceList: string[] = [];
          if (typeof audience === 'string') {
            audienceList.push(audience);
          }

          if (Array.isArray(audience)) {
            audienceList.push(...audience);
          }
          this.params.set({
            ...this.params(),
            query: { ...this.params().query, audience: audienceList },
          });

          this.selectedFilters.update((filters) => ({ ...filters, audience: audienceList }));
        }

        if (tags) {
          const tagsList: string[] = [];
          if (typeof tags === 'string') {
            tagsList.push(tags);
          }

          if (Array.isArray(tags)) {
            tagsList.push(...tags);
          }
          this.params.set({
            ...this.params(),
            query: { ...this.params().query, tags: tagsList },
          });

          this.selectedFilters.update((filters) => ({ ...filters, tags: tagsList }));
        }

        if (categories) {
          const categoriesList: string[] = [];
          if (typeof categories === 'string') {
            categoriesList.push(categories);
          }
          if (Array.isArray(categories)) {
            categoriesList.push(...categories);
          }
          this.params.set({
            ...this.params(),
            query: { ...this.params().query, categories: categoriesList },
          });

          this.selectedFilters.update((filters) => ({ ...filters, category: categoriesList }));
        }

        if (brands) {
          const brandsList: string[] = [];
          if (typeof brands === 'string') {
            brandsList.push(brands);
          }
          if (Array.isArray(brands)) {
            brandsList.push(...brands);
          }
          this.params.set({
            ...this.params(),
            query: { ...this.params().query, brand: brandsList },
          });

          this.selectedFilters.update((filters) => ({ ...filters, brand: brandsList }));
        }

        if (rating !== undefined) {
          const ratingValue = Number.parseInt(rating);
          if (!Number.isNaN(ratingValue)) {
            this.params.set({
              ...this.params(),
              query: { ...this.params().query, rating: ratingValue },
            });
          }
        }

        if (minPriceParam !== undefined) {
          const minPriceValue = Number.parseFloat(minPriceParam);
          if (!Number.isNaN(minPriceValue)) {
            this.params.set({
              ...this.params(),
              query: { ...this.params().query, 'min-price': minPriceValue },
            });

            this.selectedFilters.update((filters) => ({
              ...filters,
              'min-price': minPriceValue,
            }));
          }
        }

        if (maxPriceParam !== undefined) {
          const maxPriceValue = Number.parseFloat(maxPriceParam);
          if (!Number.isNaN(maxPriceValue)) {
            this.params.set({
              ...this.params(),
              query: { ...this.params().query, 'max-price': maxPriceValue },
            });

            this.selectedFilters.update((filters) => ({
              ...filters,
              'max-price': maxPriceValue,
            }));
          }
        }

        // Swap prices if min-price > max-price
        const minPrice = this.params().query['min-price'];
        const maxPrice = this.params().query['max-price'];
        if (maxPrice !== undefined && minPrice !== undefined && minPrice > maxPrice) {
          this.params.set({
            ...this.params(),
            query: {
              ...this.params().query,
              'min-price': maxPrice,
              'max-price': minPrice,
            },
          });
          this.selectedFilters.update((filters) => ({
            ...filters,
            'min-price': maxPrice,
            'max-price': minPrice,
          }));
        }

        // Set sort by param
        const sortOption = ProductGridHeaderSortByOptions.find(
          (option) => option.value === sortByParam,
        ) ?? { title: 'Relevance', value: 'relevance' };
        this.sortBy.set(sortOption);
        this.params.set({
          ...this.params(),
          query: { ...this.params().query, 'sort-by': sortOption.value },
        });

        // Limit and page params
        this.params.set({ ...this.params(), query: { ...this.params().query, page, limit } });

        // Fetch data from API
        this.fetchData = this.shopService.fetchProductsList(this.params()).pipe(
          tap(() => {
            this.disableFilters.set(true);
          }),

          map((data) => ({
            loading: false,
            data,
            error: null,
          })),

          tap((state) => {
            if (state.data) {
              this.containerTitle.set(title);

              this.productsList.set({
                ...state.data.products,
              });

              this.filters.set(state.data.filters);
              this.disableFilters.set(false);
            }
          }),

          startWith({
            loading: true,
            data: null,
            error: null,
          }),

          catchError((error) =>
            of({
              loading: false,
              data: null,
              error: error.message ?? 'Something went wrong',
            }),
          ),
        );
      },
    );
  }

  onSortByChange = (option: ProductGridHeaderSortByOption) => {
    this.sortBy.set(option);
    this.params.set({
      ...this.params(),
      query: { ...this.params().query, 'sort-by': option.value, page: 1 },
    });

    this.router.navigate([], {
      queryParams: { 'sort-by': option.value, page: 1 },
      queryParamsHandling: 'merge',
      relativeTo: this.route,
    });
  };

  onPageChange = (page: number) => {
    this.params.set({ ...this.params(), query: { ...this.params().query, page } });

    this.router.navigate([], {
      queryParams: { page },
      queryParamsHandling: 'merge',
      relativeTo: this.route,
    });
  };

  onFiltersSubmit = (filters: Record<string, any>) => {
    this.router.navigate([], {
      queryParams: { ...filters, page: 1 },
      queryParamsHandling: 'merge',
      relativeTo: this.route,
    });
  };
}
