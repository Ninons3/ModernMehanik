import { MatButtonModule } from '@angular/material/button';
import { SummaryCard } from '../../shared/summary-card/summary-card';
import { Component } from '@angular/core';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-admin',
  imports: [MatButtonModule, SummaryCard, PageHeading, RouterLink],
  templateUrl: './admin.html',
})
export class Admin {}
