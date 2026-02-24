import { HttpInterceptorFn } from "@angular/common/http";
import { Inject, inject } from "@angular/core";
import { Auth } from "../services/auth"; // Asegurate de que esta ruta sea correcta


/*
 Interceptor para adjuntar el token JWT a las peticiones HTTP.
 Usa la sintaxis de funcion recomendada en Angular moderno (Standalone).

*/

export const tokenInterceptor: HttpInterceptorFn =  (req, next ) => {
    // 1. Obtiene una instancia del AuthService
    // Usamos 'Inject' porque es una funcion, no una clase con constructor.
    const authService = Inject(Auth);
    const token = authService.getToken();

    // 2. Verifica si existe el token
    if(token) {
        // 3. Clona la solicitud para anadir el encabezado 'Authorization'
        // La cabecera debe usar el esquema 'Bearer' (Bearer seguido de un espacio)
        // Esto es crucial para que Spring Security reconozca el token.
        req = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    // 4. Continua con la ejecucion de la peticion
    return next(req);
}