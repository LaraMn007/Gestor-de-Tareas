import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Task, TaskService } from '../../services/tasks'
import { AuthService } from '../../services/auth';
import { TaskModalComponent } from '../task-modal/task-modal';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-task-manager',
  standalone: true,
  imports: [CommonModule, TaskModalComponent],
  templateUrl: './task-manager.html',
  styleUrls: ['./task-manager.css']
})
export class TaskManager implements OnInit, OnDestroy {
  tasks: Task[] = [];
  private subscription!: Subscription;
  showModal = false;
  editingTask: Task | null = null;
  filter: 'all' | 'pending' | 'completed' = 'all';

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.subscription = this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  get filteredTasks(): Task[] {
    if (this.filter === 'pending') return this.tasks.filter(t => !t.completed);
    if (this.filter === 'completed') return this.tasks.filter(t => t.completed);
    return this.tasks;
  }

  get pendingCount(): number {
    return this.tasks.filter(t => !t.completed).length;
  }

  get completedCount(): number {
    return this.tasks.filter(t => t.completed).length;
  }

  get totalCount(): number {
    return this.tasks.length;
  }

  openNewTaskModal(): void {
    this.editingTask = null;
    this.showModal = true;
  }

  openEditTaskModal(task: Task): void {
    this.editingTask = { ...task };
    this.showModal = true;
  }

  handleModalClose(result?: { task: Task | Omit<Task, 'id' | 'createdAt' | 'completed'>, isEdit: boolean }): void {
    this.showModal = false;
    if (result) {
      if (result.isEdit && 'id' in result.task) {
        this.taskService.updateTask(result.task.id, result.task);
      } else if (!result.isEdit) {
        console.log(result.task);
        this.taskService.addTask(result.task as Omit<Task, 'id' | 'createdAt' | 'completed'>);
      }
    }
    this.editingTask = null;
  }

  toggleComplete(task: Task): void {
    this.taskService.toggleComplete(task.id);
  }

  deleteTask(taskId: number): void {
    if (confirm('¿Eliminar esta tarea?')) {
      this.taskService.deleteTask(taskId);
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  getUserName(): string {
    const user = this.authService.getUser();
    return user?.name || user?.email || 'Usuario';
  }
}