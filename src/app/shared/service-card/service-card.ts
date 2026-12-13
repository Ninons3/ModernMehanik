import { MatCardModule } from '@angular/material/card';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-service-card',
  imports: [MatCardModule],
  templateUrl: './service-card.html',
  styleUrl: './service-card.scss',
})
export class ServiceCard {
  title = input('');
  status = input('');
  vehicle = input('');
  date = input('');
  description = input('');
}
