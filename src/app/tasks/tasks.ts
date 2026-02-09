import { Component, OnInit, OnChanges } from '@angular/core';
import { NavbarComponent } from '../shared/navbar/navbar';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../models/Task';
import { TaskService } from '../services/task-service';

@Component({
  selector: 'app-tasks',
  imports: [NavbarComponent, RouterModule, CommonModule, FormsModule],
  standalone: true,
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.css'],
})
export class TasksComponent implements OnInit, OnChanges {
  tasks: Task[] = [];

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnChanges(){
    this.loadTasks();
  }

  ngOnInit(){
    this.taskService.getTasks().subscribe((data: Task[])=>{
      this.tasks= data;
      console.log("first: ",this.tasks);
    });
    console.log("second: ",this.tasks);
  }

  loadTasks(){
    this.taskService.getTasks().subscribe((data: Task[])=>{
      this.tasks= data;
    })
  }
  onClick(task: Task){
    console.log('Task clicked:', task);
    this.router.navigate(['/Tasks', task.id]);
  }
}
