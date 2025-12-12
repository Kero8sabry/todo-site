import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService, Task } from '../../services/task.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  tasks = signal<Task[]>([]);
  completedCount = signal(0);
  pendingCount = signal(0);
  highPriorityCount = signal(0);

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.completedCount.set(tasks.filter(t => t.completed).length);
        this.pendingCount.set(tasks.filter(t => !t.completed).length);
        this.highPriorityCount.set(tasks.filter(t => t.priority === 'high' && !t.completed).length);
      },
      error: (err) => console.error('Error loading tasks:', err)
    });
  }
}



