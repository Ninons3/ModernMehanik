import { MatCardModule } from '@angular/material/card';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-summary-card',
  imports: [MatCardModule],
  templateUrl: './summary-card.html',
  styleUrl: './summary-card.scss',
})
export class SummaryCard {
  label = input.required<string>();
  count = input.required<number>();
}
