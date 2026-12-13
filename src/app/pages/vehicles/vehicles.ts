import { MatButtonModule } from '@angular/material/button';
import { Component } from '@angular/core';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { RouterLink } from '@angular/router';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';
@Component({
  selector: 'app-vehicles',
  imports: [MatButtonModule, PageHeading, RouterLink, VehicleCard],
  templateUrl: './vehicles.html',
})
export class Vehicles {}
