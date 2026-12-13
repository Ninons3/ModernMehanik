import { MatButtonModule } from '@angular/material/button';
import { Component } from '@angular/core';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { RouterLink } from '@angular/router';
import { FormField } from '../../shared/form-field/form-field';
@Component({
  selector: 'app-login',
  imports: [MatButtonModule, PageHeading, RouterLink, FormField],
  templateUrl: './login.html',
})
export class Login {}
