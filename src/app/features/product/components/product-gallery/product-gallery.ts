import { Component, computed, ElementRef, input, signal, viewChild } from '@angular/core';
import { ProductImage } from '../../models/product-details.model';

@Component({
  standalone: true,
  selector: 'app-product-gallery',
  templateUrl: './product-gallery.html',
})
export class ProductGallery {
  readonly images = input.required<ProductImage[]>();
  readonly title = input<string>('');

  readonly safeImages = computed<ProductImage[]>(() => {
    const list = this.images();
    return list && list.length > 0 ? list : [{ url: '', alt: this.title() }];
  });

  // Mobile carousel state
  protected readonly activeIndex = signal(0);
  protected readonly track = viewChild<ElementRef<HTMLDivElement>>('track');

  protected onScroll(): void {
    const el = this.track()?.nativeElement;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== this.activeIndex()) this.activeIndex.set(idx);
  }

  protected goTo(i: number): void {
    const el = this.track()?.nativeElement;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  }
}
