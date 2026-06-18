import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { UserProfileService } from '../services/user-profile.service';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { ViewState } from '../../../core/api/models/view-state.model';
import { UserProfile as UserProfileModel } from '../models/user-profile.model';
import { Spinner } from '../../../shared/ui/loaders/spinner/spinner';

@Component({
  selector: 'user-profile',
  imports: [AsyncPipe, DatePipe, Spinner],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export default class Profile {
  userProfileService = inject(UserProfileService);

  userSigoutLoading = signal(false);

  readonly profileNavigationLinks = [
    { label: 'Profile', href: '/account' },
    { label: 'Orders', href: '/account/orders' },
    { label: 'Cart', href: '/account/cart' },
    { label: 'Wishlist', href: '/account/wishlist' },
  ];

  profileData$: Observable<ViewState<UserProfileModel>> = this.userProfileService
    .getUserProfileData()
    .pipe(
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
    );
}
