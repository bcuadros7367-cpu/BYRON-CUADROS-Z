// Importar las funcionalidades de Angular
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Importar el componente de navegación
import { Navegacion } from './components/navegacion/navegacion';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Navegacion
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}