import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RescateService } from '../../services/rescate';
import { Rescate } from '../../models/rescate';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  // Servicio de comunicación con el backend
  private rescateService = inject(RescateService);

  // Variables para almacenar los registros
  rescates = signal<Rescate[]>([]);

  // Control de carga y errores
  cargando = signal(true);
  error = signal(false);

  // Ejecutar la consulta al iniciar el componente
  ngOnInit(): void {
    this.cargarRescates();
  }

  // Obtener los registros desde la API REST
  cargarRescates(): void {
    this.cargando.set(true);
    this.error.set(false);

    this.rescateService.obtenerRescates().subscribe({
      next: (datos) => {
        this.rescates.set(datos);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error('Error al obtener rescates:', error);
        this.error.set(true);
        this.cargando.set(false);
      }
    });
  }

  // Contar animales según su estado
  contarEstado(estado: Rescate['estado']): number {
    return this.rescates().filter(
      rescate => rescate.estado === estado
    ).length;
  }
}