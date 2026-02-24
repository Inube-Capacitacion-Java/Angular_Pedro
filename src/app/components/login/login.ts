import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthResponse } from '../../model/auth-response';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  credentials = {
    user: '',
    password: ''
  };

  private authService = inject(Auth);
  private router = inject(Router);

  constructor() { }

  onSubmit(): void {
    this.authService.login(this.credentials.user, this.credentials.password)
    .subscribe({
      next: (response:AuthResponse) => {
        if (response.success) {
          console.log('Login correcto');
          this.router.navigate(['/dashboard']);
        } else {
          console.log('Credenciales incorrectas');
        }
      },
      error: (err) => {
        console.error('Error:', err);
      }
    });

  }
}

