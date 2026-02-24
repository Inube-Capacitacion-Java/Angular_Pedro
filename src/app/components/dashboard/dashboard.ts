import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  userId: string | null = null ;
  // CAMBIO: Inyeccion usando la funcion 'inject()' (preferido en Standalone)
  private authService = inject(Auth);
  private router = inject(Router);

  constructor() { }

  ngOnInit(): void {
    // Recupera el ID del usuario si se guardo durante el login
    this.userId = localStorage.getItem('user_id');
  }

  /*
   Cierra la sesion, elimina el token y redirige el login.
   */

   logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
   }
}
