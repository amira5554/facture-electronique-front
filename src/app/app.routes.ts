import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./admin/admin.routes').then(m => m.adminRoutes)
  },
  {
    path: 'responsable',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./responsable/responsable.routes').then(m => m.responsableRoutes)
  },
  {
    path: 'employe',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./employe/employe.routes').then(m => m.employeRoutes)
  },
  {
    path: 'etat',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./etat/etat.routes').then(m => m.etatRoutes)
  },
  { path: '**', redirectTo: 'login' }
];
