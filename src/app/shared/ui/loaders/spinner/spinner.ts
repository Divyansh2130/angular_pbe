import { Component, input } from '@angular/core';

@Component({
  standalone: true,
  selector: 'loader-spinner',
  template: `
    <span
      [class]="[styles(), SIZE_MAP[size()], color()].join(' ')"
      class="loader border-solid inline-block box-border"
    ></span>
  `,
  styles: `
    :host {
      display: flex;
      justify-content: center;
    }
  `,
})
export class Spinner {
  SIZE_MAP: Record<string, string> = {
    xs: 'size-4 md:size-6 border',
    sm: 'size-6 md:size-8 border-2',
    md: 'size-8 md:size-10 border-3',
    lg: 'size-10 md:size-12 border-4',
    xl: 'size-12 md:size-16 border-5',
  };

  styles = input<string>('');
  size = input<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');
  color = input<string>('border-primary border-b-bg');
}
