import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../models/Task';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  api='http://localhost:8080/tasks';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]>{
    return this.http.get<Task[]>(this.api);
  }
  

  getTaskById(id: number): Observable<Task>{
    return this.http.get<Task>(`${this.api}/${id}`);
  }

  createTask(task: Task): Observable<Task>{
    return this.http.post<Task>(this.api,task);
  }
}
