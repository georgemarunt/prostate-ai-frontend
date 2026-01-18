import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then((m) => m.Login),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/app-shell/app-shell').then((m) => m.AppShell),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'pacient' },

      {
        path: 'pacient',
        canActivate: [roleGuard(['PACIENT'])],
        loadComponent: () =>
          import('./features/patient-dashboard/patient-dashboard').then((m) => m.PatientDashboard),
      },
      {
        path: 'medic',
        canActivate: [roleGuard(['MEDIC'])],
        loadComponent: () =>
          import('./features/doctor-dashboard/doctor-dashboard').then((m) => m.DoctorDashboard),
      },
      {
        path: 'medic/pacient/:id',
        canActivate: [roleGuard(['MEDIC'])],
        loadComponent: () =>
          import('./features/patient-detail/patient-detail').then((m) => m.PatientDetail),
      },
      {
        path: 'admin',
        canActivate: [roleGuard(['ADMIN'])],
        loadComponent: () =>
          import('./features/admin-dashboard/admin-dashboard').then((m) => m.AdminDashboard),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
