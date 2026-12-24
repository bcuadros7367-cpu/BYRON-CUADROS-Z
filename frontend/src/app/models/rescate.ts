// Interfaz que representa un expediente de rescate
export interface Rescate {
  _id?: string;
  titulo: string;
  descripcion: string;
  categoria: 'Perro' | 'Gato' | 'Silvestre';
  urgencia: 'Alta' | 'Media' | 'Baja';
  estado: 'Rescatado' | 'En Tratamiento' | 'En Adopción' | 'Adoptado';
  createdAt?: string;
  updatedAt?: string;
}