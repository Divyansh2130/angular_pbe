import { Component, input, signal } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-accordion-section',
  templateUrl: './accordion-section.html',
})
export class AccordionSection {
  readonly title = input.required<string>();
  readonly defaultOpen = input(false);

  protected readonly open = signal(false);

  ngOnInit(): void {
    this.open.set(this.defaultOpen());
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }
}
