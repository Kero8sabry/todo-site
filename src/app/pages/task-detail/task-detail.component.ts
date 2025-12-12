import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TaskService, Task } from '../../services/task.service';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.css'
})
export class TaskDetailComponent implements OnInit {
  task: Task | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTask(+id);
    }
  }

  loadTask(id: number) {
    this.taskService.getTaskById(id).subscribe({
      next: (task) => {
        this.task = task || null;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading task:', err);
        this.loading = false;
      }
    });
  }

  toggleComplete() {
    if (!this.task) return;
    
    const updatedTask = { ...this.task, completed: !this.task.completed };
    this.taskService.updateTask(updatedTask).subscribe({
      next: () => {
        this.task = updatedTask;
      }
    });
  }

  deleteTask() {
    if (!this.task) return;
    
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(this.task.id).subscribe({
        next: () => {
          this.router.navigate(['/tasks']);
        }
      });
    }
  }
}



