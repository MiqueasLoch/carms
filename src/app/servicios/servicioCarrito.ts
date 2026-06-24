import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class servicioCarrito {
  productos: Producto[] = []

  obtenerProductos() {
    return this.productos
  }

  add(p: any) {
    const productoCreado = this.productos.find(prod => prod.id === p.id)

    if (productoCreado) {
      productoCreado.cantidad++
    } else {
      this.productos.push({
        ...p,
        cantidad: 1
      })
    }
  }

  edit(action: string, p: Producto) {
    switch (action) {
      case '+':
        p.cantidad++
        break
      case '-':
        if (p.cantidad !== 1) {
          p.cantidad--
        }
        break
    }

    console.log(p.cantidad)
  }

  delete(p: any) {
    this.productos = this.productos.filter(prod => prod.id !== p.id);
    console.log('se borro algo creo')
  }

  vaciar() {
    this.productos = []
  }

}
