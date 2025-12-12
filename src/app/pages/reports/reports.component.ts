import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../../services/task.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent implements OnInit {
  tasks = signal<Task[]>([]);

  // Computed statistics
  totalTasks = computed(() => this.tasks().length);
  completedTasks = computed(() => this.tasks().filter(t => t.completed).length);
  pendingTasks = computed(() => this.tasks().filter(t => !t.completed).length);
  completionRate = computed(() => {
    const total = this.totalTasks();
    return total > 0 ? Math.round((this.completedTasks() / total) * 100) : 0;
  });

  // Priority breakdown
  highPriority = computed(() => this.tasks().filter(t => t.priority === 'high').length);
  mediumPriority = computed(() => this.tasks().filter(t => t.priority === 'medium').length);
  lowPriority = computed(() => this.tasks().filter(t => t.priority === 'low').length);

  // Category breakdown
  categoryStats = computed(() => {
    const categories = new Map<string, { total: number; completed: number }>();
    this.tasks().forEach(task => {
      const category = task.category || 'Uncategorized';
      const current = categories.get(category) || { total: 0, completed: 0 };
      current.total++;
      if (task.completed) current.completed++;
      categories.set(category, current);
    });
    return Array.from(categories.entries()).map(([name, stats]) => ({
      name,
      total: stats.total,
      completed: stats.completed,
      pending: stats.total - stats.completed,
      completionRate: stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0
    })).sort((a, b) => b.total - a.total);
  });

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
      },
      error: (err) => console.error('Error loading tasks:', err)
    });
  }
}



