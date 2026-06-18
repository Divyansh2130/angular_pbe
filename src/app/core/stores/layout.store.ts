import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LayoutStore {
  showFooter = signal(true);
  showHeader = signal(true);

  setFooterVisible(value: boolean) {
    this.showFooter.set(value);
  }

  setHeaderVisible(value: boolean) {
    this.showHeader.set(value);
  }
}
