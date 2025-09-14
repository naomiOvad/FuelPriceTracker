import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [  provideHttpClient(), // 💡 כאן מוסיפים את התמיכה ב-
  provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)]
};
