import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

type AuthStatus = 'pending' | 'authenticated' | 'unauthenticated';

interface GlobalStoreState {
  authStatus: AuthStatus;
}

const initialState: GlobalStoreState = {
  authStatus: 'pending',
};

export const GlobalStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    setAuthStatus(status: AuthStatus) {
      patchState(store, () => ({
        authStatus: status,
      }));
    },
  })),
);
