import { bootstrapApplication } from '@angular/platform-browser';
import { withInMemoryScrolling, provideRouter } from '@angular/router';
import { App } from './app/app';
import { routes } from './app/routes';
bootstrapApplication(App, {
  providers: [
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })),
  ],
}).catch(console.error);
