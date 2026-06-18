import { Component, inject, input, OnInit, output, signal } from '@angular/core';
import { FilterObject } from './filters.types';
import { SortObjectPipe } from '../../pipes/sort-object.pipe';
import { CurrencyExchangeStore } from '../../../core/services/currency-exchange/currency-store';

@Component({
  selector: 'app-filters',
  imports: [SortObjectPipe],
  templateUrl: './filters.html',
  styleUrl: './filters.css',
})
export class FilterComponent implements OnInit {
  readonly currencyStore = inject(CurrencyExchangeStore);

  filters = input.required<FilterObject[]>();
  selectedFiltersFromUrl = input<Record<string, any>>({});
  filtersSubmit = output<Record<string, any>>();
  disableFilters = input(false);

  selectedFilters: Record<string, any> = {};
  sectionState: Record<string, ReturnType<typeof signal<boolean>>> = {};
  // Search controls on select filters
  searchState: Record<string, ReturnType<typeof signal<string>>> = {};
  minimumOptionsToShowSearch = 10;

  toggleMultiSelect(key: string, value: any) {
    if (!this.selectedFilters[key]) {
      this.selectedFilters[key] = [];
    }

    const index = this.selectedFilters[key].indexOf(value);

    if (index > -1) {
      this.selectedFilters[key].splice(index, 1);
    } else {
      this.selectedFilters[key].push(value);
    }
  }

  setSingleSelect(key: string, value: any) {
    this.selectedFilters[key] = value;
  }

  setRange(key: string, type: 'min' | 'max', value: number, keyPostfix: string, event: Event) {
    const input = event.target as HTMLInputElement;

    const minKey = `${key}-min`;
    const maxKey = `${key}-max`;

    let min = this.selectedFilters[minKey] ?? value;
    let max = this.selectedFilters[maxKey] ?? value;

    const GAP = 0;

    if (type === 'min') {
      if (value > max - GAP) {
        value = max - GAP;
        input.value = String(value); // force UI thumb back
      }
      const newMin = Math.min(value, max - GAP);
      this.selectedFilters[minKey] = newMin;
    } else {
      if (value < min + GAP) {
        value = min + GAP;
        input.value = String(value);
      }
      const newMax = Math.max(value, min + GAP);
      this.selectedFilters[maxKey] = newMax;
    }

    this.selectedFilters[`${type}-${keyPostfix}`] = value;
  }

  getPriceConverted(price: number | string) {
    if (typeof price === 'string') price = Number.parseFloat(price);

    const value = this.currencyStore.converted(price);

    return Math.ceil(value);
  }

  private readonly localeMap: Record<string, string> = {
    INR: 'en-IN',
    USD: 'en-US',
    EUR: 'de-DE',
  };

  getFormattedPrice(price: number | string): string {
    if (typeof price === 'string') price = Number.parseFloat(price);

    const currency = this.currencyStore.selectedCurrency();
    const locale = this.localeMap[currency] ?? 'en-US';
    const value = Math.ceil(this.currencyStore.converted(price));

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  }

  handleFilterBtnClick() {
    this.filtersSubmit.emit(this.selectedFilters);
  }

  ngOnInit() {
    this.filters().forEach((f) => {
      this.sectionState[f.key] = signal(true);
      this.searchState[f.key] = signal('');
    });
  }

  getFilteredOptions(filter: FilterObject) {
    if (filter.type === 'range' || filter.type === 'boolean') return [];

    const search = this.searchState[filter.key]?.().toLowerCase() || '';

    if (!search) return filter.options;

    return filter.options.filter((opt) => opt.label.toLowerCase().includes(search));
  }

  toggleSection(key: string) {
    this.sectionState[key].update((v) => !v);
  }
}
