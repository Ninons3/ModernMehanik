import { MatButtonModule } from '@angular/material/button';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-account-links',
  imports: [MatButtonModule, RouterLink],
  templateUrl: './account-links.html',
  styleUrl: './account-links.scss',
})
export class AccountLinks {}
