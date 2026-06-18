import { AsyncPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { catchError, exhaustMap, map, of, startWith, Subject, tap } from 'rxjs';
import { Spinner } from '../../shared/ui/loaders/spinner/spinner';
import { Router, RouterLinkActive, RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { AuthApiService } from '../auth/services/auth-api.service';
import { UserStore } from '../../core/stores/user.store';

@Component({
  selector: 'app-user-account',
  imports: [AsyncPipe, Spinner, RouterLinkActive, RouterOutlet, RouterLinkWithHref],
  templateUrl: './user-account.html',
  styleUrl: './user-account.css',
})
export default class UserAccount {
  authService = inject(AuthApiService);
  private router = inject(Router);
  private userStore = inject(UserStore);

  readonly profileNavigationLinks = [
    { label: 'Profile', path: '/account' },
    { label: 'Orders', path: '/account/orders' },
    { label: 'Cart', path: '/account/cart' },
    { label: 'Wishlist', path: '/account/wishlist' },
  ];

  user = computed(() => {
    const { email, firstName, lastName } = this.userStore.getUserDataForProfileHero();
    return { email, firstName, lastName };
  });

  private signoutTrigger$ = new Subject<void>();

  signoutUser$ = this.signoutTrigger$.pipe(
    exhaustMap(() =>
      this.authService.signoutUser().pipe(
        tap(() => {
          this.router.navigate(['/a/login'], {
            queryParams: { returnUrl: '/account' },
          });
        }),
        map((data) => ({
          loading: false,
          data,
          error: null,
        })),
        startWith({
          loading: true,
          data: null,
          error: null,
        }),
        catchError((err) =>
          of({
            loading: false,
            data: null,
            error: err,
          }),
        ),
      ),
    ),
    startWith({
      loading: false,
      data: null,
      error: null,
    }),
  );

  handleUserSignOut() {
    this.signoutTrigger$.next();
  }
}
