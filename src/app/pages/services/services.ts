import { Component } from '@angular/core';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { ServiceCard } from '../../shared/service-card/service-card';
@Component({
  selector: 'app-services',
  imports: [PageHeading, ServiceCard],
  templateUrl: './services.html',
})
export class Services {}
