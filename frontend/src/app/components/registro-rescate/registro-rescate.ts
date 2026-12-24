import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RescateService } from '../../services/rescate';
import { Rescate } from '../../models/rescate';

@Component({
  selector: 'app-registro-rescate',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './registro-rescate.html',
  styleUrl: './registro-rescate.css'
})
export class RegistroRescate {

  // Servicio de conexión con la API
  private rescateService = inject(RescateService);

  // Mensajes de respuesta
  mensaje = signal('');
  error = signal('');
  guardando = signal(false);

  // Datos iniciales del formulario
  rescate: Rescate = {
    titulo: '',
    descripcion: '',
    categoria: 'Perro',
    urgencia: 'Media',
    estado: 'Rescatado'
  };

  // Registrar un nuevo rescate
  guardarRescate(): void {

    if (this.guardando()) return;

    this.mensaje.set('');
    this.error.set('');

    // Validar campos obligatorios
// Normalizar los datos ingresados por el usuario
this.rescate.titulo = this.rescate.titulo.trim();
this.rescate.descripcion = this.rescate.descripcion.trim();

// Validar campos obligatorios
if (!this.rescate.titulo || !this.rescate.descripcion) {
  this.error.set('Complete todos los campos obligatorios.');
  return;
}

// Validar longitud del título
if (this.rescate.titulo.length < 5 ||
    this.rescate.titulo.length > 150) {

  this.error.set(
    'El título debe contener entre 5 y 150 caracteres.'
  );

  return;
}

// Validar longitud de la descripción
if (this.rescate.descripcion.length < 10 ||
    this.rescate.descripcion.length > 1500) {

  this.error.set(
    'La descripción debe contener entre 10 y 1500 caracteres.'
  );

  return;
}

    this.guardando.set(true);

    // Enviar información al servidor
    this.rescateService.crearRescate(this.rescate).subscribe({

      next: (respuesta) => {
        this.mensaje.set(respuesta.mensaje);
        this.guardando.set(false);
        this.limpiarFormulario();
      },

      error: (err) => {
        this.error.set(
          err.error?.mensaje || 'No se pudo registrar el rescate.'
        );

        this.guardando.set(false);
      }
    });
  }

  // Restablecer los campos
  limpiarFormulario(): void {
    this.rescate = {
      titulo: '',
      descripcion: '',
      categoria: 'Perro',
      urgencia: 'Media',
      estado: 'Rescatado'
    };
  }
}