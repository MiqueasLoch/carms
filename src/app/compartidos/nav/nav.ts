import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { servicioCarrito } from '../../servicios/servicioCarrito';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav  implements OnInit{
  constructor(private carritoService: servicioCarrito) {
  }

  producto: Producto[] = []

  ngOnInit() {
    this.producto = this.carritoService.obtenerProductos();
  }
  
}
