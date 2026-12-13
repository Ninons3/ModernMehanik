import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-product-card',
  imports: [MatCardModule, MatButtonModule, FontAwesomeModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  icon = input.required<IconDefinition>();
  category = input('');
  title = input('');
  description = input('');
  price = input('');
}
