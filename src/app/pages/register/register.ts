import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Component } from '@angular/core';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { RouterLink } from '@angular/router';
import { FormField } from '../../shared/form-field/form-field';
@Component({
  selector: 'app-register',
  imports: [MatButtonModule, MatCheckboxModule, PageHeading, RouterLink, FormField],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {}
