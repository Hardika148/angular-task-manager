import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from '../services/task.service';
import { Task } from '../models/task.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  tasks$!: Observable<Task[]>;

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit() {
    this.tasks$ = this.taskService.getTasks();
  }

  editTask(task: Task) {
    this.router.navigate(['/edit', task.id]);
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
  }

  createTask() {
    this.router.navigate(['/create']);
  }
}
