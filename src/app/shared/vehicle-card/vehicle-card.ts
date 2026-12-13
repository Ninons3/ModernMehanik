import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCarSide } from '@fortawesome/free-solid-svg-icons';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-vehicle-card',
  imports: [MatCardModule, MatButtonModule, FontAwesomeModule, RouterLink],
  templateUrl: './vehicle-card.html',
})
export class VehicleCard {
  readonly faCarSide = faCarSide;
  title = input('');
  plate = input('');
  year = input('');
  km = input('');
}
