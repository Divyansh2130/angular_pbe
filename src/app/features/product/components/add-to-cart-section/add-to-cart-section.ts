import { Component, computed, input, output, signal } from '@angular/core';
import { VariantSummary } from '../../models/product-details.model';

@Component({
  standalone: true,
  selector: 'app-add-to-cart-section',
  templateUrl: './add-to-cart-section.html',
})
export class AddToCartSection {
  readonly variant = input.required<VariantSummary>();
  readonly addToCart = output<{ sku: string; quantity: number }>();
  readonly notifyMe = output<string>();

  protected readonly quantity = signal(1);

  protected readonly inStock = computed(() => {
    const v = this.variant();
    if (v.inventory.type === 'single') return (v.inventory.stock ?? 0) > 0;
    return (v.inventory.sizes ?? []).some((s) => s.stock > 0);
  });

  protected readonly maxQuantity = computed(() => {
    const v = this.variant();
    if (v.inventory.type === 'single') return v.inventory.stock ?? 0;
    return (v.inventory.sizes ?? []).reduce((a, s) => a + s.stock, 0);
  });

  protected readonly lowStock = computed(() => {
    const max = this.maxQuantity();
    return max > 0 && max <= 5;
  });

  protected dec(): void {
    this.quantity.update((q) => Math.max(1, q - 1));
  }
  protected inc(): void {
    this.quantity.update((q) => Math.min(this.maxQuantity() || 1, q + 1));
  }

  protected onAdd(): void {
    if (!this.inStock()) {
      this.notifyMe.emit(this.variant().sku);
      return;
    }
    this.addToCart.emit({ sku: this.variant().sku, quantity: this.quantity() });
  }
}
