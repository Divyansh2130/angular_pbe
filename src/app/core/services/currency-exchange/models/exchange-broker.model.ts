import { Observable } from "rxjs";

export interface ExchangeRateResponse {
    from: string
    to: string
    rate: number
    date: string
}

export interface ExchangeRateBroker {
    getRate(from: string, to: string): Observable<ExchangeRateResponse>
}