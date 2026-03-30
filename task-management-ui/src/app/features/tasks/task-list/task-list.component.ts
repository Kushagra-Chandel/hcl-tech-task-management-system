import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../core/models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  isLoading = true;
  error = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading = true;
    this.error = '';
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to load tasks. Verify backend is running on https://localhost:7275';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.tasks = this.tasks.filter(t => t.id !== id);
        },
        error: (err) => {
          alert('Failed to delete task');
          console.error(err);
        }
      });
    }
  }

  toggleStatus(task: Task): void {
    const newStatus = task.status === 0 ? 1 : 0;
    this.taskService.updateTask(task.id, { ...task, status: newStatus }).subscribe({
      next: () => {
        task.status = newStatus;
      },
      error: (err) => {
        alert('Failed to update task status');
        console.error(err);
      }
    });
  }
}
