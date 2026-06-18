import { Component, inject, input } from '@angular/core';
import { Product } from '../../../features/product/models/product.model';
import { RouterLink } from "@angular/router";
import { CurrencyExchangeStore } from '../../../core/services/currency-exchange/currency-store';


@Component({
  standalone: true,
  selector: 'app-product-card',
  imports: [ RouterLink ],
  templateUrl: './product-card.html',
  styles: `
  :host {
    scroll-snap-align: center;
  }
  `,
  providers: [CurrencyExchangeStore]
})
export default class ProductCard {
  readonly data = input.required<Product>();
  readonly imageLoading = input<'lazy' | 'eager' | 'auto'>('lazy');
  
  readonly currencyStore = inject(CurrencyExchangeStore);

  localeMap: Record<string, string> = {
    INR: 'en-IN',
    USD: 'en-US',
    EUR: 'de-DE'
  };

  getCurrencyParts(price: number | string) {
    if(typeof price === 'string')
      price = Number.parseFloat(price);
    
    const currency = this.currencyStore.selectedCurrency();
    const locale = this.localeMap[currency];

    const value = this.currencyStore.converted(price);

    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0
    });

    const parts = formatter.formatToParts(value);

    const symbol = parts.find(p => p.type === 'currency')?.value || '';
    const amount = parts
      .filter(p => p.type !== 'currency')
      .map(p => p.value)
      .join('');

    return { symbol, amount };
  }
}
