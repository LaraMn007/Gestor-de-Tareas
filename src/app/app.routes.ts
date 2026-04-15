import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { TaskManager } from './components/task-manager/task-manager';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: RegisterComponent },
  {
    path: 'tasks',
    component: TaskManager,
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/login' }
];