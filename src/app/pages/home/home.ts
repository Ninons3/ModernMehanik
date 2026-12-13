import { MatButtonModule } from '@angular/material/button';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faCalendarCheck,
  faArrowRight,
  faCarSide,
  faScrewdriverWrench,
  faBoxOpen,
} from '@fortawesome/free-solid-svg-icons';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FeatureCard } from '../../shared/feature-card/feature-card';
@Component({
  selector: 'app-home',
  imports: [MatButtonModule, FontAwesomeModule, RouterLink, FeatureCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  readonly faCalendarCheck = faCalendarCheck;
  readonly faArrowRight = faArrowRight;
  readonly faCarSide = faCarSide;
  readonly faScrewdriverWrench = faScrewdriverWrench;
  readonly faBoxOpen = faBoxOpen;
}
