import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../shared/navbar/navbar';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../models/Task';
import { TaskService } from '../services/task-service';

@Component({
  selector: 'app-task',
  imports: [NavbarComponent, RouterModule, CommonModule, FormsModule],
  templateUrl: './task.html',
  styleUrls: ['./task.css'],
})
export class TaskComponent implements OnInit {

  id: any;
  taskMap= new Map<number, Task>();
  tasks: Task[] = [];
  taskscopy: Task[] = [];
  isModalOpen = false;
  title='';
  description='';
  status='';

  constructor(private route: ActivatedRoute, private taskService: TaskService, private router: Router) { }

  ngOnInit(): void {
    this.loadTasks();
    this.route.paramMap.subscribe(params => {
      this.id = Number(params.get('id'));
    });
    this.buildTaskMap();
     console.log(this.taskMap);
     console.log(this.id);
     console.log(this.tasks[this.id-1]);
  }

  buildTaskMap(): void{
    this.tasks.forEach(t => {
      if (t.id !== undefined) {
        this.taskMap.set(t.id, t);
      }
    });
  }
  loadTasks(): void {
    this.taskService.getTasks().subscribe((data: Task[]) => {
      this.tasks = data;
    });
  }

  markAsCompleted(): void {
    this.tasks[this.id - 1].status = "completed";
    return;
  }

  deleteTask(): void {
    this.taskscopy = [...this.tasks];
    this.tasks.splice(this.id - 1, 1);
     console.log(this.tasks);
    console.log(this.taskscopy);
    this.buildTaskMap();
    this.goBack();
  }
/*
  goBack(): void{
    window.history.back();
  }*/
  goBack(): void {
    this.router.navigate(['/Tasks']);
  }
  editTask(): void {
    // Placeholder for edit task functionality
    console.log('Edit task functionality to be implemented.');
  }
  OpenModal(): void {
    this.isModalOpen = true;
    this.title = this.tasks[this.id - 1].title || '';
    this.description = this.tasks[this.id - 1].description || '';
    this.status = this.tasks[this.id - 1].status || '';
  }
  CloseModal(): void {
    this.isModalOpen = false;
    this.title = '';
    this.description = '';
    this.status = '';
  }
  validateEdit(): void {
    if (this.title.trim() === '' || this.description.trim() === '' || this.status.trim() === '') {
      alert('All fields are required.');
      return;
    }
    this.tasks[this.id - 1].title = this.title;
    this.tasks[this.id - 1].description = this.description;
    this.tasks[this.id - 1].status = this.status;
    this.CloseModal();
  }
}
