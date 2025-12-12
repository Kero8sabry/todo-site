import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css'
})
export class AddTaskComponent {
  task = {
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    category: '',
    dueDate: '',
    completed: false,
    userId: 1
  };

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.task.title.trim()) {
      alert('Please enter a task title');
      return;
    }

    this.taskService.addTask(this.task).subscribe({
      next: () => {
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        console.error('Error adding task:', err);
        alert('Failed to add task. Please try again.');
      }
    });
  }

  onCancel() {
    this.router.navigate(['/tasks']);
  }
}



