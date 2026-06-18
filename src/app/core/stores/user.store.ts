import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

interface UserStoreState {
  isLoggedIn: boolean;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
}

const initialState: UserStoreState = {
  isLoggedIn: false,
  email: '',
  firstName: '',
  lastName: '',
  role: '',
};

export const UserStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withMethods((store) => ({
    setLoginData(email: string, firstName: string, lastName: string, role: string) {
      patchState(store, () => ({
        email,
        firstName,
        lastName,
        role,
        isLoggedIn: true,
      }));
    },
    getUserDataForProfileHero() {
      return {
        email: store.email(),
        firstName: store.firstName(),
        lastName: store.lastName(),
      };
    },
  })),
);
