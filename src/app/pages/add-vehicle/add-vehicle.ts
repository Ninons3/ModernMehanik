import { MatButtonModule } from '@angular/material/button';
import { Component } from '@angular/core';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { FormField } from '../../shared/form-field/form-field';
@Component({
  selector: 'app-add-vehicle',
  imports: [MatButtonModule, PageHeading, FormField],
  templateUrl: './add-vehicle.html',
})
export class AddVehicle {}
