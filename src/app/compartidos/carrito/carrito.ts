import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { servicioCarrito } from '../../servicios/servicioCarrito';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-carrito',
  imports: [RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito implements OnInit {
  constructor(private carritoService: servicioCarrito) { }
  carrito: Producto[] = []
  total: number = 0

  ngOnInit() {
    this.carrito = this.carritoService.obtenerProductos();
  }

  edit(action: string, p: Producto) {
    this.carritoService.edit(action, p)
    this.actualizar()
  }

  delete(p: Producto) {
    this.carritoService.delete(p);
    this.actualizar()
  }

  vaciar() {
    this.carritoService.vaciar()
    this.actualizar()
  }

  actualizar() {
    this.carrito = this.carritoService.obtenerProductos();
  }

  calcularTotal() {

  }

}

