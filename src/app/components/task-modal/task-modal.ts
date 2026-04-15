import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule, FormGroup, Validators, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Task } from '../../services/tasks';

@Component({
  selector: 'app-task-modal',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './task-modal.html',
  styleUrls: ['./task-modal.css']
})
export class TaskModalComponent {
  @Input() task: Task | null = null;
  @Output() close = new EventEmitter<{ task: Task | Omit<Task, 'id' | 'createdAt' | 'completed'>, isEdit: boolean } | undefined>();
  taskForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      priority: ['', Validators.required]
    });
  }

  formData = {
    title: '',
    description: '',
    priority: 'Media' as 'Alta' | 'Media' | 'Baja'
  };

  ngOnInit(): void {
    if (this.task) {
      this.taskForm.patchValue(this.task);
    }
  }

  submit(): void {
      if (this.task) {
        // Edición
        const updatedTask: Task = {
          ...this.task,
          ...this.taskForm.value
        };
        this.close.emit({ task: updatedTask, isEdit: true });
      } else {
        console.log(this.taskForm.value);
        // Nueva tarea
        this.close.emit({ task: this.taskForm.value, isEdit: false });
      }
    console.log("asd");
  }

  cancel(): void {
    this.close.emit(undefined);
  }
}