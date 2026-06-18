import { Component, computed, input } from '@angular/core';

export interface MockReview {
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
}

@Component({
  standalone: true,
  selector: 'app-reviews-section',
  templateUrl: './reviews-section.html',
})
export class ReviewsSection {
  readonly average = input<number>(0);
  readonly count = input<number>(0);
  readonly reviews = input<MockReview[]>([]);

  protected readonly distribution = computed(() => {
    const buckets = [0, 0, 0, 0, 0];
    for (const r of this.reviews()) {
      const idx = Math.min(5, Math.max(1, Math.round(r.rating))) - 1;
      buckets[idx]++;
    }
    const total = this.reviews().length || 1;
    return [5, 4, 3, 2, 1].map((star) => ({
      star,
      pct: Math.round((buckets[star - 1] / total) * 100),
      count: buckets[star - 1],
    }));
  });
}
