// Importar el sistema de rutas de Angular
import { Routes } from '@angular/router';

// Importar los componentes de la aplicación
import { Dashboard } from './components/dashboard/dashboard';
import { RegistroRescate } from './components/registro-rescate/registro-rescate';
import { ListadoCasos } from './components/listado-casos/listado-casos';

// Definir las rutas del sistema
export const routes: Routes = [

  // Redireccionar al panel principal
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  // Panel de control
  {
    path: 'dashboard',
    component: Dashboard,
    title: 'Panel de control'
  },

  // Registro de animales rescatados
  {
    path: 'registrar',
    component: RegistroRescate,
    title: 'Registrar rescate'
  },

  // Listado de casos
  {
    path: 'rescates',
    component: ListadoCasos,
    title: 'Listado de rescates'
  },

  // Redireccionar rutas inexistentes
  {
    path: '**',
    redirectTo: 'dashboard'
  }

];