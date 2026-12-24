import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RescateService } from '../../services/rescate';
import { Rescate } from '../../models/rescate';

@Component({
  selector: 'app-listado-casos',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './listado-casos.html',
  styleUrl: './listado-casos.css'
})
export class ListadoCasos implements OnInit {

  private rescateService = inject(RescateService);

  // Almacenamiento de los registros
  rescates = signal<Rescate[]>([]);

  // Variables de búsqueda y filtros
  busqueda = '';
  filtroCategoria = '';
  filtroEstado = '';

  // Control de mensajes
  mensaje = signal('');
  error = signal('');
  cargando = signal(true);
  procesando = signal(false);

  // Registro seleccionado para edición
  rescateEditando = signal<Rescate | null>(null);

  ngOnInit(): void {
    this.cargarRescates();
  }

  // Consultar registros desde MongoDB
  cargarRescates(): void {

    this.cargando.set(true);
    this.error.set('');

    this.rescateService.obtenerRescates().subscribe({

      next: (datos) => {
        this.rescates.set(datos);
        this.cargando.set(false);
      },

      error: () => {
        this.error.set('No se pudieron cargar los registros.');
        this.cargando.set(false);
      }
    });
  }

  // Aplicar búsqueda y filtros
  get rescatesFiltrados(): Rescate[] {

    const texto = this.busqueda.toLowerCase().trim();

    return this.rescates().filter(rescate => {

      const coincideTexto =
        rescate.titulo.toLowerCase().includes(texto) ||
        rescate.descripcion.toLowerCase().includes(texto);

      const coincideCategoria =
        !this.filtroCategoria ||
        rescate.categoria === this.filtroCategoria;

      const coincideEstado =
        !this.filtroEstado ||
        rescate.estado === this.filtroEstado;

      return coincideTexto &&
             coincideCategoria &&
             coincideEstado;
    });
  }

  // Restablecer filtros
  limpiarFiltros(): void {
    this.busqueda = '';
    this.filtroCategoria = '';
    this.filtroEstado = '';
  }

  // Seleccionar un expediente
  editarRescate(rescate: Rescate): void {
    this.rescateEditando.set({ ...rescate });
    this.mensaje.set('');
    this.error.set('');
  }

  // Cancelar edición
  cancelarEdicion(): void {
    this.rescateEditando.set(null);
  }

  // Actualizar estado y urgencia
  guardarCambios(): void {

    const rescate = this.rescateEditando();

    if (!rescate?._id || this.procesando()) return;

    this.procesando.set(true);
    this.error.set('');

    const datos = {
      estado: rescate.estado,
      urgencia: rescate.urgencia
    };

    this.rescateService.actualizarRescate(
      rescate._id,
      datos
    ).subscribe({

      next: (respuesta) => {
        this.mensaje.set(respuesta.mensaje);
        this.rescateEditando.set(null);
        this.procesando.set(false);
        this.cargarRescates();
      },

      error: () => {
        this.error.set('No se pudo actualizar el expediente.');
        this.procesando.set(false);
      }
    });
  }

  // Eliminar un expediente
  eliminarRescate(rescate: Rescate): void {

    if (!rescate._id || this.procesando()) return;

    const confirmar = window.confirm(
      '¿Está seguro de eliminar el registro "' +
      rescate.titulo + '"?'
    );

    if (!confirmar) return;

    this.procesando.set(true);
    this.mensaje.set('');
    this.error.set('');

    this.rescateService.eliminarRescate(
      rescate._id
    ).subscribe({

      next: (respuesta) => {
        this.mensaje.set(respuesta.mensaje);
        this.procesando.set(false);
        this.cargarRescates();
      },

      error: () => {
        this.error.set('No se pudo eliminar el registro.');
        this.procesando.set(false);
      }
    });
  }
}