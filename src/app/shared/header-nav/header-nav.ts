import { Component } from '@angular/core';
import { NavLink } from '../nav-link/nav-link';
@Component({
  selector: 'app-header-nav',
  imports: [NavLink],
  templateUrl: './header-nav.html',
  styleUrl: './header-nav.scss',
})
export class HeaderNav {}
