import { MatCardModule } from '@angular/material/card';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-feature-card',
  imports: [MatCardModule, FontAwesomeModule, RouterLink],
  templateUrl: './feature-card.html',
  styleUrl: './feature-card.scss',
})
export class FeatureCard {
  readonly faArrowRight = faArrowRight;
  icon = input.required<IconDefinition>();
  title = input('');
  description = input('');
  path = input('/');
  action = input('Odpri');
}
