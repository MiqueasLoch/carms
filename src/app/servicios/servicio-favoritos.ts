import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class ServicioFavoritos {
  productos: Producto[] = []

  obtenerProductos() {
    return this.productos
  }

  isFavorito(p: Producto) {
    return (!this.productos.find(prod => prod.id === p.id)) 
  }

  add(p:Producto) {
    if (!this.productos.find(prod => prod.id === p.id)) {
      this.productos.push(p)
    }
    console.log('si entro')
  }

  delete(p:Producto) {
    this.productos = this.productos.filter(prod => prod.id !== p.id)
  }
}
