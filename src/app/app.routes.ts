import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    // Ruta para el login (sin proteccion)
    { path: 'login', component: Login },

    // Ruta principal del dashboard (PROTEGIDA)
    {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [authGuard] // < -- aplica la guardia aqui
    },

    // Ruta por defecto: redirigirte al dashboard (la guardia redirigira al login si es necesario)
    { path: '', redirectTo: '/dashboard', pathMatch: 'full'},
];
