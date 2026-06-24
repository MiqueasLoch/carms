import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Productos } from './paginas/productos/productos';
import { Contacto } from './paginas/contacto/contacto';
import { Ofertas } from './paginas/ofertas/ofertas';
import { Carrito } from './compartidos/carrito/carrito';
import { Favoritos } from './compartidos/favoritos/favoritos';
import { Microsesion } from './auth/microsesion/microsesion';
import { Registro } from './auth/registro/registro';


export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full'},
    { path: 'inicio', component: Inicio},
    { path: 'productos', component: Productos},
    { path: 'contacto', component: Contacto},
    { path: 'ofertas', component: Ofertas},
    { path: 'carrito', component: Carrito},
    { path: 'favoritos', component: Favoritos},
    { path: 'inicio-sesion', component: Microsesion},
    { path: 'registro', component: Registro},
    { path: '**', redirectTo: 'inicio' },

];
