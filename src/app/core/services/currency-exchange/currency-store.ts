import { ExchangeRateService } from './exchnage-rate';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { inject } from '@angular/core';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, of, pipe, switchMap, tap } from 'rxjs';

type CurrencyExchangeStore = {
  baseCurrency: string;
  selectedCurrency: string;
  exchangeRate: number;
  isLoading: boolean;
}

const initialState: CurrencyExchangeStore = {
  baseCurrency: 'USD',
  selectedCurrency: 'INR',
  exchangeRate: 1,
  isLoading: false
}

export const CurrencyExchangeStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withMethods((store, exchangeService = inject(ExchangeRateService)) => {
    const fetchRate = rxMethod<string>(
      pipe(
        tap(() =>
          patchState(store, {
            isLoading: true
          })
        ),

        switchMap((currency) =>
          exchangeService
            .getRate(store.baseCurrency(), currency)
            .pipe(
              tap((rate) =>
                patchState(store, {
                  exchangeRate: rate,
                  selectedCurrency: currency,
                  isLoading: false
                })
              ),
              catchError((err) => {
                patchState(store, {
                  isLoading: false,
                });
                // TODO: Replace this alert with a toast
                alert(err);
                return of(null);
              })
            )
        )
      )
    );

    return {
      converted(price: number | string) {
        if(typeof price === 'string')
          price = Number(price);

        return price * store.exchangeRate();
      },
      updateSelectedCurrency(currency: string) {
        if (currency === store.selectedCurrency()) return;
        fetchRate(currency);
      },
      _fetchRate: fetchRate
    }
  }),

  withHooks({
    onInit(store){
      store._fetchRate(store.selectedCurrency());
    }
  })
)
