import { Component, computed, input } from '@angular/core';
import { SuperCategory } from '../../../category/models/category.models';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-browse-by-category',
  imports: [RouterLink, NgClass],
  templateUrl: './browse-by-category.html',
  styles: ``,
})
export class BrowseByCategory {
  data = input.required<SuperCategory[]>();

  ssmSpans = computed(() => this.calculateSpans(3));
  xlSpans = computed(() => this.calculateSpans(4));

  isLastAndAlone(index: number, total: number): boolean {
    return total % 3 === 1 && index === total - 1;
  }

  calculateSpans(totalCols: number): number[] {
    const items = this.data();
    const spans: number[] = new Array(items.length);

    let rowStart = 0;
    let rowSpan = 0;

    for (let i = 0; i < items.length; i++) {
      const span = items[i]?.webDisplayOptions?.span ?? 1;

      if (rowSpan + span > totalCols) {
        rowStart = i;
        rowSpan = 0;
      }

      rowSpan += span;
      spans[i] = span;

      const nextSpan = items[i + 1]?.webDisplayOptions?.span ?? 1;

      const isRowEnd =
        i === items.length - 1 || rowSpan === totalCols || rowSpan + nextSpan > totalCols;

      if (isRowEnd) {
        const remaining = totalCols - rowSpan;

        if (remaining > 0) {
          spans[i] += remaining;
        }
      }
    }

    return spans;
  }

  scrollCategoriesOnClick(toLeft: boolean = false) {
    const container = document.getElementById('home-categories');
    if (container) {
      const scrollAmount = container.clientWidth;
      container.scrollBy({
        left: toLeft ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  }

  randomColor(): string {
    const colors = ['#2D3A1F', '#111827', '#1C1F26', '#0A1931'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
}
