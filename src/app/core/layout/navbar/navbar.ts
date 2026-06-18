import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NavigationEnd, Params, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { debounceTime, distinctUntilChanged, filter, Observable } from 'rxjs';
import { NAV_OPTIONS, ShopParams } from '../../constants/static.constants';

@Component({
  standalone: true,
  selector: 'app-navbar',
  imports: [RouterLink, ReactiveFormsModule, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  searchValue = new FormGroup({
    value: new FormControl(''),
  });
  navOptions = NAV_OPTIONS;
  hoveredOption: string | null = null;
  activeQueryParameters = signal<Params>({});
  activePathParameters = signal<string[]>([]);
  isShopPageActive = signal(false);

  isMobileMenuOpen = signal(false);
  openAccordion = signal<string | null>(null);

  cachebuildRoute: Record<string, string[]> = {};

  router: Router = inject(Router);

  constructor() {
    this.searchValue.valueChanges
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe((value) => {
        if (value.value) {
          this.handleSearchValueChange(value.value);
        }
      });
  }

  ngOnInit(): void {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      const urlTree = this.router.parseUrl(this.router.url);
      const segments = urlTree.root.children['primary']?.segments.map((s) => s.path) || [];

      const searchQuery = urlTree.queryParams['search'] || null;
      if (searchQuery) {
        this.searchValue.setValue({ value: searchQuery }, { emitEvent: false });
      }

      if (segments[0] === 'shop') {
        this.isShopPageActive.set(true);
        // urlTree.queryParams contains the object of query params
        // e.g., { category: ['electronics', 'shirts'] }
        this.activeQueryParameters.set(urlTree.queryParams);
        this.activePathParameters.set(segments.slice(1));
      } else {
        this.isShopPageActive.set(false);
        this.activeQueryParameters.set({});
        this.activePathParameters.set([]);
      }
    });
  }

  handleSearchValueChange(value: string) {
    this.router.navigate(['/shop'], { queryParams: { search: value } });
  }

  onSearchFormSubmit() {
    if (this.searchValue.value.value) this.handleSearchValueChange(this.searchValue.value.value);
  }

  onMouseLeaveMenu() {
    setTimeout(() => {
      this.hoveredOption = null;
    }, 300);
  }

  isActive(options: any, pathParams: any): boolean {
    return (
      JSON.stringify(this.activeQueryParameters()) === JSON.stringify(options ?? {}) &&
      pathParams === this.activePathParameters().join(',')
    );
  }

  toggleMobileMenu() {
    const isOpen = this.isMobileMenuOpen();
    this.isMobileMenuOpen.update((v) => {
      return !v;
    });

    document.body.style.overflowY = isOpen ? 'auto' : 'hidden';
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
    document.body.style.overflowY = 'auto';
  }

  toggleAccordion(label: string) {
    this.openAccordion.update((current) => (current === label ? null : label));
  }

  // buildRoute(subOption: ShopParams) {
  //   const cachedRoute = this.cachebuildRoute[JSON.stringify(subOption)];
  //   if (cachedRoute) {
  //     return cachedRoute;
  //   }

  //   const route = [subOption?.superCategory, subOption?.subCategory, subOption?.category].filter(
  //     (o) => o !== undefined,
  //   );
  //   this.cachebuildRoute[JSON.stringify(subOption)] = route;
  //   return route;
  // }
}
