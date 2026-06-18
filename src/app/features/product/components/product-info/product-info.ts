import { Component, inject, input } from '@angular/core';
import { CurrencyExchangeStore } from '../../../../core/services/currency-exchange/currency-store';
import { VariantSummary } from '../../models/product-details.model';

@Component({
  standalone: true,
  selector: 'app-product-info',
  templateUrl: './product-info.html',
})
export class ProductInfo {
  readonly title = input.required<string>();
  readonly brand = input<string | null | undefined>(null);
  readonly variant = input.required<VariantSummary>();
  readonly ratingAverage = input<number | null | undefined>(null);
  readonly ratingCount = input<number | null | undefined>(null);

  protected readonly currencyStore = inject(CurrencyExchangeStore);

  private readonly localeMap: Record<string, string> = {
    INR: 'en-IN',
    USD: 'en-US',
    EUR: 'de-DE',
  };

  protected discountedPrice(): number {
    const v = this.variant();
    const d = v.discount;
    if (!d || !d.value) return v.price;
    return d.type === 'percentage' ? (v.price * (100 - d.value)) / 100 : v.price - d.value;
  }

  protected getCurrencyParts(price: number) {
    const currency = this.currencyStore.selectedCurrency();
    const locale = this.localeMap[currency] ?? 'en-US';
    const value = this.currencyStore.converted(price);
    const parts = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).formatToParts(value);
    const symbol = parts.find((p) => p.type === 'currency')?.value ?? '';
    const amount = parts
      .filter((p) => p.type !== 'currency')
      .map((p) => p.value)
      .join('');
    return { symbol, amount };
  }
}
