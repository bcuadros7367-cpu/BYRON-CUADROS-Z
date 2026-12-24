import { Injectable, inject, isDevMode } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Rescate } from '../models/rescate';

@Injectable({
  providedIn: 'root'
})
export class RescateService {

  // Cliente para realizar peticiones HTTP
  private http = inject(HttpClient);

  // Dirección local de la API REST
// Dirección de la API según el entorno de ejecución
private apiUrl = isDevMode()
  ? 'http://localhost:3000/rescates'
  : 'https://backend-production-d4ad4db1.up.railway.app/rescates';

  // Obtener todos los rescates
  obtenerRescates(): Observable<Rescate[]> {
    return this.http.get<Rescate[]>(this.apiUrl);
  }

  // Consultar un rescate por ID
  obtenerRescatePorId(id: string): Observable<Rescate> {
    return this.http.get<Rescate>(`${this.apiUrl}/${id}`);
  }

  // Registrar un nuevo rescate
  crearRescate(rescate: Rescate) {
    return this.http.post<{ mensaje: string; rescate: Rescate }>(
      this.apiUrl,
      rescate
    );
  }

  // Actualizar un expediente
  actualizarRescate(id: string, rescate: Partial<Rescate>) {
    return this.http.put<{ mensaje: string; rescate: Rescate }>(
      `${this.apiUrl}/${id}`,
      rescate
    );
  }

  // Eliminar un rescate
  eliminarRescate(id: string) {
    return this.http.delete<{ mensaje: string; rescate: Rescate }>(
      `${this.apiUrl}/${id}`
    );
  }
}