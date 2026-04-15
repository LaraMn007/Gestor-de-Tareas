import { Injectable } from '@angular/core';

export interface Tarea {
  id: number;
  titulo: string;
  descripcion: string;
  prioridad: 'Alta' | 'Media' | 'Baja';
  estado: 'Pendiente' | 'En Progreso' | 'Completado';
  fechaVencimiento: string;
  completada: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TareasService {

  private readonly CLAVE = 'tareas';

  obtenerTareas(): Tarea[] {
    const data = localStorage.getItem(this.CLAVE);
    return data ? JSON.parse(data) : [];
  }

  agregarTarea(tarea: Omit<Tarea, 'id' | 'completada'>): void {
    const tareas = this.obtenerTareas();
    const nuevaTarea: Tarea = {
      ...tarea,
      id: Date.now(),
      completada: false
    };
    tareas.push(nuevaTarea);
    this.guardar(tareas);
  }

  eliminarTarea(id: number): void {
    const tareas = this.obtenerTareas().filter(t => t.id !== id);
    this.guardar(tareas);
  }

  toggleCompletada(id: number): void {
    const tareas = this.obtenerTareas().map(t =>
      t.id === id ? { ...t, completada: !t.completada } : t
    );
    this.guardar(tareas);
  }

  private guardar(tareas: Tarea[]): void {
    localStorage.setItem(this.CLAVE, JSON.stringify(tareas));
  }
}