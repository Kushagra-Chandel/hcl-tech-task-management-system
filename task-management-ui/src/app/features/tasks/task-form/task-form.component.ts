import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../../core/services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent implements OnInit {
  taskForm: FormGroup;
  isEditMode = false;
  taskId: number | null = null;
  isLoading = false;
  isSaving = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: [''],
      status: [0, Validators.required],
      dueDate: ['']
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.taskId = Number(idParam);
      this.loadTask(this.taskId);
    }
  }

  loadTask(id: number): void {
    this.isLoading = true;
    this.taskService.getTaskById(id).subscribe({
      next: (task) => {
        let formattedDate = '';
        if (task.dueDate) {
          const date = new Date(task.dueDate);
          formattedDate = date.toISOString().split('T')[0];
        }

        this.taskForm.patchValue({
          title: task.title,
          description: task.description,
          status: task.status,
          dueDate: formattedDate
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to load task details.';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    this.error = '';

    const formValues = this.taskForm.value;
    const taskData: any = {
      title: formValues.title,
      description: formValues.description,
      status: Number(formValues.status)
    };

    if (formValues.dueDate) {
      taskData.dueDate = new Date(formValues.dueDate).toISOString();
    } else {
      taskData.dueDate = null;
    }

    if (this.isEditMode && this.taskId) {
      this.taskService.updateTask(this.taskId, taskData).subscribe({
        next: () => {
          this.router.navigate(['/tasks']);
        },
        error: (err) => {
          this.error = 'Failed to update task.';
          this.isSaving = false;
          console.error(err);
        }
      });
    } else {
      this.taskService.createTask(taskData).subscribe({
        next: () => {
          this.router.navigate(['/tasks']);
        },
        error: (err) => {
          this.error = 'Failed to create task.';
          this.isSaving = false;
          console.error(err);
        }
      });
    }
  }
}
