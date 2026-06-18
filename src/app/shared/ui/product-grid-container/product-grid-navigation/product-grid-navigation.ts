import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-product-grid-navigation',
  standalone: true,
  templateUrl: './product-grid-navigation.html',
})
export default class ProductGridNavigation {
  page = input.required<number>();
  totalPages = input.required<number>();

  pageChange = output<number>();

  // Generate visible page numbers with ellipsis
  pages = computed(() => {
    const current = this.page();
    const total = this.totalPages();

    const pages: (number | string)[] = [];

    if (total <= 4) {
      // show all pages
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);

      if (current > 3) {
        pages.push('...');
      }

      const start = Math.max(2, current - 1);
      const end = Math.min(total - 1, current + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (current < total - 2) {
        pages.push('...');
      }

      pages.push(total);
    }

    return pages;
  });

  goToPage(page: number | string) {
    if (typeof page === 'string') page = parseInt(page, 10);

    if (Number.isNaN(page)) return;

    if (page < 1 || page > this.totalPages()) return;
    if (page === this.page()) return;

    this.pageChange.emit(page);
  }

  previous() {
    this.goToPage(this.page() - 1);
  }

  next() {
    this.goToPage(this.page() + 1);
  }
}
