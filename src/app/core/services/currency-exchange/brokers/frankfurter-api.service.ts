import { map, Observable, tap } from "rxjs";
import { ExchangeRateBroker, ExchangeRateResponse } from "../models/exchange-broker.model";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

interface ApiResponse {
    amount: number
    base: string
    date: string
    rates: Record<string, number>
}

@Injectable({ providedIn: 'root' })
export class FrankfurterApiExchangeRateBrokerService implements ExchangeRateBroker {
    constructor(private http: HttpClient){}

    getRate(from: string, to: string): Observable<ExchangeRateResponse> {
        return this.http
            .get<ApiResponse>(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`)
            .pipe(
                map(res => ({
                    from: res.base,
                    to: to,
                    rate: res.rates[to],
                    date: res.date
                }))
            );
    }
}