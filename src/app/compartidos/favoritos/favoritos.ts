import { Component, OnInit } from '@angular/core';
import { ServicioFavoritos } from '../../servicios/servicio-favoritos';
import { servicioCarrito } from '../../servicios/servicioCarrito';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-favoritos',
  imports: [],
  templateUrl: './favoritos.html',
  styleUrl: './favoritos.css',
})
export class Favoritos implements OnInit {
  constructor(private favoritoService: ServicioFavoritos, private carritoService: servicioCarrito) { }

  favorito: Producto[] = []

  ngOnInit() {
    this.favorito = this.favoritoService.obtenerProductos();
  }

  delete(p: Producto) {
    this.favoritoService.delete(p)
    this.favorito = this.favoritoService.obtenerProductos();
  }

  mostrarAnio(valor: string): string {

    switch (valor.toLowerCase()) {
      case 'antes1500':
        return '-1500';

      case 'entre1500':
        return '1500 - 1800';

      case 'despues1800':
        return '+1800';

      default:
        return valor.charAt(0).toUpperCase() + valor.slice(1);
    }

  }

  addCarrito(p:Producto) {
    console.log("se agrego el producto " + p.nombre + " al carrito")
    this.carritoService.add(p);
  }
}
