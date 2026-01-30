import { Routes } from '@angular/router';
import { authGuard } from '../components/auth-component/auth.guard';

export const routes: Routes = [
  // AUTH PAGES
  {
    path: '',
    loadComponent: () =>
      import('../components/auth-component/auth-component').then((m) => m.AuthComponent),
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('../components/auth-component/login-component/login-component').then(
            (m) => m.LoginComponent,
          ),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('../components/auth-component/register-component/register-component').then(
            (m) => m.RegisterComponent,
          ),
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
    ],
  },

  // USER DASHBOARD
  {
    path: 'dashboard',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    data: { role: 'User' },
    loadComponent: () =>
      import('../components/user-dashboard-component/user-dashboard-component').then(
        (m) => m.UserDashboardComponent,
      ),
  },

  // ADMIN DASHBOARD
  {
    path: 'admin',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    data: { role: 'Admin' },
    loadComponent: () =>
      import('../components/admin-dashboard-component/admin-dashboard-component').then(
        (m) => m.AdminDashboardComponent,
      ),
    children: [
      {
        path: 'course',
        loadComponent: () =>
          import('../components/admin-dashboard-component/course-component/course-component').then(
            (m) => m.CourseComponent,
          ),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('../components/admin-dashboard-component/users-component/users-component').then(
            (m) => m.UsersComponent,
          ),

      },
      {
        path: 'enrollments',
        loadComponent: () =>
          import('../components/admin-dashboard-component/enrollment-component/enrollment-component').then(
            (m) => m.EnrollmentComponent,
          ),
      },
      {
        path: 'admin',
        redirectTo: 'admin/course',
        pathMatch:'full'
      },
    ],
  },

  // FALLBACK
  {
    path: '**',
    redirectTo: 'login',
  },
];
