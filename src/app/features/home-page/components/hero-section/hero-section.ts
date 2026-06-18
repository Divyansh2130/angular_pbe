import { Component, OnDestroy, signal } from '@angular/core';
import { HERO_DATA } from '../../../../core/constants/static.constants';
import { RouterLink } from "@angular/router";
import { AnimateCounter } from '../../../../shared/ui/animate-counter/animate-counter';
import { NgClass } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-hero-section',
  imports: [RouterLink, AnimateCounter, NgClass],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection implements OnDestroy {
  bannerData = HERO_DATA;
  activeBanner = signal<number>(0);

  private intervalId!: any;

  constructor() {
    // this.startAutoSlide();
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.activeBanner.update(i =>
        (i + 1) % this.bannerData.length
      );
    }, 5000); // change every 5 seconds
  }

  goToSlide(index: number) {
    this.activeBanner.set(index);
    this.restartAutoSlide();
  }

  restartAutoSlide() {
    clearInterval(this.intervalId);
    // this.startAutoSlide();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
}
