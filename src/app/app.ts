import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Route, Router, RouterOutlet } from '@angular/router';
import { LayoutStore } from './core/stores/layout.store';
import { GlobalStore } from './core/stores/global.store';
import { Navbar } from './core/layout/navbar/navbar';
import { catchError, defer, filter, of, startWith, tap } from 'rxjs';
import { Footer } from './core/layout/footer/footer';
import { UserStore } from './core/stores/user.store';
import { AuthApiService } from './features/auth/services/auth-api.service';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private globalStore = inject(GlobalStore);
  layoutStore = inject(LayoutStore);
  private userStore = inject(UserStore);
  private authService = inject(AuthApiService);

  constructor() {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      let route = this.route;

      while (route.firstChild) {
        route = route.firstChild;
      }

      const hideFooter = route.snapshot.data['hideFooter'];

      this.layoutStore.setFooterVisible(!hideFooter);
    });
  }

  ngOnInit(): void {
    this.initAuth();
  }

  initAuth() {
    defer(() => {
      this.globalStore.setAuthStatus('pending');

      return this.authService.verifyUserToken();
    })
      .pipe(
        tap((response) => {
          if (!response) {
            this.globalStore.setAuthStatus('unauthenticated');
            return;
          }

          const { email, firstName, lastName, role } = response;
          this.userStore.setLoginData(email, firstName, lastName, role);
          this.globalStore.setAuthStatus('authenticated');
        }),
        catchError(() => {
          this.globalStore.setAuthStatus('unauthenticated');
          return of(null);
        }),
      )
      .subscribe();
  }
}
