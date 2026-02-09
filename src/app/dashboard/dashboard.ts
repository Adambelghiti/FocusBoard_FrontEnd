import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../shared/navbar/navbar';
import { Task } from '../models/Task';
import { TaskService } from '../services/task-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [NavbarComponent, FormsModule, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit {

  tasks: Task[] = [];
  // add these properties for the template
  countTDO: number = 0;
  countDoing: number = 0;
  countDone: number = 0;

  status='';
  description='';
  title='';
  isModalOpen = false;

  constructor(private taskService: TaskService, private route: Router, private cd: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.LoadTasks();
  }
  countTasks(): void {
    this.countTDO = this.tasks.filter(task => task.status === "To Do").length;
    this.countDoing = this.tasks.filter(task => task.status === "Doing").length;
    this.countDone = this.tasks.filter(task => task.status === "Done").length;
    // ensure view updates if change detection didn't run
    this.cd.detectChanges();
    console.log(`To Do: ${this.countTDO}, Doing: ${this.countDoing}, Done: ${this.countDone}`);
  }
  LoadTasks(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
      this.countTasks();


      console.log(this.tasks);
 });
  }
  CreateTask(): void {
    // Logic to create a new task
    this.taskService.createTask({title: this.title, description: this.description, status: this.status} as Task).subscribe(newTask => {
      this.tasks.push(newTask);
      this.countTasks();
      this.CloseModal();
    });
    this.CloseModal();
    this.route.navigate(['/Tasks']);
  }

  CloseModal(): void {
    this.isModalOpen = false;
  }
  OpenModal(): void {
    this.isModalOpen = true;
  }
}
