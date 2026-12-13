import { MatButtonModule } from '@angular/material/button';
import { Component } from '@angular/core';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { FormField } from '../../shared/form-field/form-field';
@Component({
  selector: 'app-contact',
  imports: [MatButtonModule, PageHeading, FormField],
  templateUrl: './contact.html',
})
export class Contact {}
