import { Component, inject } from '@angular/core';
import { HeroSection } from './components/hero-section/hero-section';
import { HomeApiService } from './services/home-api.service';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { ViewState } from '../../core/api/models/view-state.model';
import { HomeData } from './models/api-response.model';
import ProductSectionComponent from './components/products-section/products-section';
import { BrowseByCategory } from "./components/browse-by-category/browse-by-category";
import { Spinner } from "../../shared/ui/loaders/spinner/spinner";

@Component({
  standalone: true,
  selector: 'app-home-page',
  imports: [HeroSection, AsyncPipe, ProductSectionComponent, BrowseByCategory, Spinner],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  providers: [HomeApiService]
})
export default class HomePage {
  private apiService = inject(HomeApiService)

  readonly homeData$: Observable<ViewState<HomeData>> = this.apiService.fetchHomeData().pipe(
    map(data => ({
      loading: false,
      data: data,
      error: null
    })),

    startWith({
      loading: true,
      data: null,
      error: null
    }),

    catchError(error =>
      of({
        loading: false,
        data: null,
        error: error.message ?? 'Something went wrong'
      })
    )
  )
}
