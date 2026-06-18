import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { GlobalStore } from '../../stores/global.store';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, map, take } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const globalStore = inject(GlobalStore);
  const router = inject(Router);

  return toObservable(globalStore.authStatus).pipe(
    filter((status) => status !== 'pending'),
    take(1),
    map((status) => {
      if (status === 'authenticated') {
        return true;
      }

      return router.createUrlTree(['/a/login'], {
        queryParams: { returnUrl: state.url },
      });
    }),
  );
};
