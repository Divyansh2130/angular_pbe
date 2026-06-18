import { inject, Injectable } from "@angular/core";
import { catchError, map, Observable, of, tap, throwError } from "rxjs";
import { ExchangeRateBroker } from "./models/exchange-broker.model";
import { FrankfurterApiExchangeRateBrokerService } from "./brokers/frankfurter-api.service";


@Injectable({ providedIn: 'root' })
export class ExchangeRateService {
    private broker: ExchangeRateBroker = inject(FrankfurterApiExchangeRateBrokerService);
    private cache = new Map<string, { rate: number; timestamp: number }>();
    private TTL = 1000 * 60 * 60;

    getRate(from: string, to: string): Observable<number> {
        const key = `${from}-${to}`;
        const cached = this.cache.get(key);

        if (cached && Date.now() - cached.timestamp < this.TTL) {
            return of(cached.rate);
        }

        return this.broker.getRate(from, to).pipe(
            map(res => {
                if (!res?.rate) {
                    throw new Error('Invalid exchange rate response');
                }
                return res.rate;
            }),
            tap(rate =>
                this.cache.set(key, { rate, timestamp: Date.now() })
            ),
            catchError(err => {
                console.error('Exchange rate fetch failed:', err);

                return throwError(() =>
                    new Error(`Unable to update currency at the moment.`)
                );
            })
        );
    }
}