import 'zone.js'; // <-- ¡Esta es la línea mágica!
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app'; // (o como se llame tu archivo principal)

bootstrapApplication(App, appConfig)
  .catch((err: any) => console.error(err)); // <-- Agregamos el : any aquí