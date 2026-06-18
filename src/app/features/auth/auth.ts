import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LayoutStore } from '../../core/stores/layout.store';

@Component({
  selector: 'app-auth',
  imports: [RouterOutlet],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export default class Auth implements OnInit, OnDestroy {
  readonly layoutStore = inject(LayoutStore);

  ngOnInit(): void {
    this.layoutStore.setFooterVisible(false);
    this.layoutStore.setHeaderVisible(false);
  }

  ngOnDestroy(): void {
    this.layoutStore.setFooterVisible(true);
    this.layoutStore.setHeaderVisible(true);
  }
}
