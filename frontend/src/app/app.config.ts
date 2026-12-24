// Importar la configuración de Angular
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

// Importar el sistema de navegación
import { provideRouter } from '@angular/router';

// Importar el cliente HTTP para consumir la API REST
import { provideHttpClient } from '@angular/common/http';

// Importar las rutas del proyecto
import { routes } from './app.routes';

// Configuración general de la aplicación
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient()
  ]
};