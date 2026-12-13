import { MatButtonModule } from '@angular/material/button';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faFilter,
  faCompactDisc,
  faOilCan,
  faWind,
  faCartShopping,
} from '@fortawesome/free-solid-svg-icons';
import { Component } from '@angular/core';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../shared/product-card/product-card';
@Component({
  selector: 'app-shop',
  imports: [MatButtonModule, FontAwesomeModule, PageHeading, RouterLink, ProductCard],
  templateUrl: './shop.html',
})
export class Shop {
  readonly faFilter = faFilter;
  readonly faCompactDisc = faCompactDisc;
  readonly faOilCan = faOilCan;
  readonly faWind = faWind;
  readonly faCartShopping = faCartShopping;
}
