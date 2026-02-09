import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { LoginComponent } from './login/login';
import { TasksComponent } from './tasks/tasks';
import { TaskComponent } from './task/task';

export const routes: Routes = [
  { path: '', component: LoginComponent},
  { path: 'dashboard/admin', component: DashboardComponent},
  { path: 'login', component:LoginComponent},
  {path: 'Tasks', component: TasksComponent},
  {path: 'Tasks/:id', component: TaskComponent},
  {path: '**', redirectTo: '/login'}
];
