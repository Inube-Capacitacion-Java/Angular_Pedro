import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { Auth } from '../services/auth';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state): boolean | UrlTree => {
  const authService = inject(Auth);
  const router = inject(Router);

  // Validamos sesion
  const loggedIn = authService.isLoggedIn();

  if (loggedIn) {
  return true;
  }

  console.log('Acceso denegado: Redirigiendo a /login');
  return router.createUrlTree(['/login']);
};
