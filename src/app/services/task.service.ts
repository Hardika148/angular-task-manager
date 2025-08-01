import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks = new BehaviorSubject<Task[]>([]);

  getTasks(): Observable<Task[]> {
    return this.tasks.asObservable();
  }

  addTask(task: Task) {
    const current = this.tasks.value;
    const newTask = { ...task, id: Date.now() };
    this.tasks.next([...current, newTask]);
  }

  updateTask(updated: Task) {
    const current = this.tasks.value.map(t => t.id === updated.id ? updated : t);
    this.tasks.next(current);
  }

  deleteTask(id: number) {
    this.tasks.next(this.tasks.value.filter(t => t.id !== id));
  }

  getTask(id: number): Task | undefined {
    return this.tasks.value.find(t => t.id === id);
  }
}
