import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../app/services/auth.service';


export const authGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.getToken();

  if (!auth.isLoggedIn() ||!token || auth.isTokenExpired(token)) {
    router.navigate(['/login']);
    return false;
  }

  const expectedRole = route.data?.['role'];
  const userRole = auth.getUserRole();

  if (expectedRole && userRole !== expectedRole) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
