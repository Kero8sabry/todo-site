import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService, Task } from '../../services/task.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent implements OnInit {
  tasks = signal<Task[]>([]);
  filteredTasks = signal<Task[]>([]);
  filter = signal<'all' | 'completed' | 'pending'>('all');
  searchTerm = signal('');

  // Computed signals for counts
  pendingCount = computed(() => this.tasks().filter(t => !t.completed).length);
  completedCount = computed(() => this.tasks().filter(t => t.completed).length);

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.applyFilters();
      },
      error: (err) => console.error('Error loading tasks:', err)
    });
  }

  applyFilters() {
    let filtered = [...this.tasks()];

    // Apply search filter
    if (this.searchTerm()) {
      const term = this.searchTerm().toLowerCase();
      filtered = filtered.filter(task => 
        task.title.toLowerCase().includes(term) ||
        task.description.toLowerCase().includes(term) ||
        task.category.toLowerCase().includes(term)
      );
    }

    // Apply status filter
    if (this.filter() === 'completed') {
      filtered = filtered.filter(task => task.completed);
    } else if (this.filter() === 'pending') {
      filtered = filtered.filter(task => !task.completed);
    }

    this.filteredTasks.set(filtered);
  }

  onFilterChange(filter: 'all' | 'completed' | 'pending') {
    this.filter.set(filter);
    this.applyFilters();
  }

  onSearchChange(term: string) {
    this.searchTerm.set(term);
    this.applyFilters();
  }

  toggleComplete(task: Task) {
    const updatedTask = { ...task, completed: !task.completed };
    this.taskService.updateTask(updatedTask).subscribe({
      next: () => {
        const tasks = this.tasks().map(t => t.id === task.id ? updatedTask : t);
        this.tasks.set(tasks);
        this.applyFilters();
      }
    });
  }
}

