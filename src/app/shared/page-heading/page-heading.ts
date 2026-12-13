import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-heading',
  imports: [],
  templateUrl: './page-heading.html',
})
export class PageHeading {
  title = input('');
  description = input('');
}
