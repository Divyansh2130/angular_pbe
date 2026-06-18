import { Component, input } from '@angular/core';
import { BreadcrumbItem } from './breadcrumb.model';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-breadcrumb-navigation',
  imports: [RouterLink],
  templateUrl: './breadcrumb-navigation.html',
  styleUrl: './breadcrumb-navigation.css',
})
export default class BreadcrumbNavigation {
  items = input.required<BreadcrumbItem[]>();
}
