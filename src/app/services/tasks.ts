import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: 'Alta' | 'Media' | 'Baja';
  completed: boolean;
  createdAt: Date;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly STORAGE_KEY = 'tasks';
  private tasksSubject = new BehaviorSubject<Task[]>(this.loadTasks());
  tasks$ = this.tasksSubject.asObservable();

  private loadTasks(): Task[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      const tasks = JSON.parse(stored);
      // Convertir fechas string a Date
      return tasks.map((t: any) => ({ ...t, createdAt: new Date(t.createdAt) }));
    }
    // Datos iniciales de ejemplo (como en el mockup)
    return [
      {
        id: 1,
        title: 'Completar proyecto de React',
        description: 'Finalizar el gestor de tareas con todas las funcionalidades',
        priority: 'Alta',
        completed: false,
        createdAt: new Date('2026-04-14')
      },
      {
        id: 2,
        title: 'Revisar documentación',
        description: 'Leer la documentación de Angular para el siguiente proyecto',
        priority: 'Media',
        completed: false,
        createdAt: new Date('2026-04-11')
      },
      {
        id: 3,
        title: 'Reunión de equipo',
        description: 'Asistir a la reunión semanal del equipo de desarrollo',
        priority: 'Baja',
        completed: true,
        createdAt: new Date('2026-04-07')
      }
    ];
  }

  private saveTasks(tasks: Task[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
    this.tasksSubject.next(tasks);
  }

  getTasks(): Observable<Task[]> {
    return this.tasks$;
  }

  addTask(task: Omit<Task, 'id' | 'createdAt' | 'completed'>): void {
    const tasks = this.tasksSubject.value;
    const newTask: Task = {
      ...task,
      id: Date.now(),
      completed: false,
      createdAt: new Date()
    };
    this.saveTasks([...tasks, newTask]);
  }

  updateTask(id: number, updatedData: Partial<Task>): void {
    const tasks = this.tasksSubject.value.map(t =>
      t.id === id ? { ...t, ...updatedData } : t
    );
    this.saveTasks(tasks);
  }

  toggleComplete(id: number): void {
    const tasks = this.tasksSubject.value.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    this.saveTasks(tasks);
  }

  deleteTask(id: number): void {
    const tasks = this.tasksSubject.value.filter(t => t.id !== id);
    this.saveTasks(tasks);
  }
}