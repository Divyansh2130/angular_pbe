import { Component, HostListener, inject, input, output, signal } from '@angular/core';
import { CurrencyExchangeStore } from '../../../../core/services/currency-exchange/currency-store';
import { VariantSummary } from '../../models/product-details.model';

@Component({
  standalone: true,
  selector: 'app-mobile-sticky-bar',
  templateUrl: './mobile-sticky-bar.html',
})
export class MobileStickyBar {
  readonly title = input.required<string>();
  readonly variant = input.required<VariantSummary>();
  readonly addToCart = output<void>();

  protected readonly visible = signal(false);
  protected readonly currencyStore = inject(CurrencyExchangeStore);

  @HostListener('window:scroll')
  onScroll(): void {
    this.visible.set(window.scrollY > 480);
  }

  protected price(): string {
    const v = this.variant();
    const d = v.discount;
    const final =
      !d || !d.value
        ? v.price
        : d.type === 'percentage'
          ? (v.price * (100 - d.value)) / 100
          : v.price - d.value;

    const currency = this.currencyStore.selectedCurrency();
    const value = this.currencyStore.converted(final);
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  }
}
