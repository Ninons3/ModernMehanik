import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faWrench } from '@fortawesome/free-solid-svg-icons';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderNav } from '../header-nav/header-nav';
import { AccountLinks } from '../account-links/account-links';
@Component({
  selector: 'app-header',
  imports: [FontAwesomeModule, RouterLink, HeaderNav, AccountLinks],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly faWrench = faWrench;
}
