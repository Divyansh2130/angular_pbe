import { Component, effect, input, signal, untracked } from '@angular/core';


@Component({
  standalone: true,
  selector: 'app-animate-counter',
  templateUrl: './animate-counter.html',
  styleUrl: './animate-counter.css',
})
export class AnimateCounter {
  endValue = input<number>(0);
  duration = input<number>(3000);

  digits = signal<number[]>([]);

  private timers: number[] = [];

  private animateEffect = effect(() => {

    const target = this.toDigits(this.endValue());

    this.animateTo(target);

  });

  private toDigits(num: number): number[] {
    return num.toString().split('').map(Number);
  }

  private animateTo(target: number[]) {
    // stop previous animation
    this.timers.forEach(clearTimeout);
    this.timers = [];

    const current = untracked(() => this.digits());

    const maxLength = Math.max(current.length, target.length);

    const paddedCurrent = current.join('').padStart(maxLength, '0').split('').map(Number);
    const paddedTarget = target.join('').padStart(maxLength, '0').split('').map(Number);

    if (current.length !== maxLength) {
      this.digits.set(paddedCurrent);
    }

    paddedTarget.forEach((digit, i) => {
      const id = window.setTimeout(() => {
        this.digits.update((d) => {
          const copy = [...d];
          copy[i] = digit;
          return copy;
        });
      }, (i+1) * 120);

      this.timers.push(id);
    });
  }
}

 