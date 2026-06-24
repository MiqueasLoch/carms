import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { servicioCarrito } from '../../servicios/servicioCarrito';
import { ServicioFavoritos } from '../../servicios/servicio-favoritos';

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {
  i: number = 0
  c: number = 0
  productos: Producto[] = [
    {
      id: this.i++,
      nombre: "Espada",
      tipo: "Espada",
      material: "Madera",
      diseno: "antes1500",
      precio: 299,
      stock: 50,
      imagen: "assets/productos/espadas/espada1.png",
      disponibilidad: true,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Maza Medieval",
      tipo: "Maza",
      material: "Metal",
      diseno: "entre1500",
      precio: 249,
      stock: 39,
      imagen: "assets/productos/maza/maza.png",
      disponibilidad: true,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Dagas",
      tipo: "Dagas",
      material: "Metal",
      diseno: "despues1800",
      precio: 99,
      stock: 0,
      imagen: "assets/productos/dagas/Dagas.png",
      disponibilidad: false,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Hacha Vikinga",
      tipo: "Hacha",
      material: "Metal",
      diseno: "antes1500",
      precio: 449,
      stock: 30,
      imagen: "assets/productos/hacha/hacha.png",
      disponibilidad: true,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Escudo",
      tipo: "Escudo",
      material: "Madera",
      diseno: "entre1500",
      precio: 299,
      stock: 50,
      imagen: "assets/productos/escudo/escudo.png",
      disponibilidad: true,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Lanza",
      tipo: "Lanza",
      material: "Madera",
      diseno: "entre1500",
      precio: 199,
      stock: 100,
      imagen: "assets/productos/lanza/lanza.png",
      disponibilidad: true,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Escudito",
      tipo: "Escudo",
      material: "Plastico",
      diseno: "antes1500",
      precio: 19,
      stock: 100,
      imagen: "assets/productos/escudo/escudo2.png",
      disponibilidad: true,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Escudo Epico",
      tipo: "Escudo",
      material: "Metal",
      diseno: "despues1800",
      precio: 249,
      stock: 100,
      imagen: "assets/productos/escudo/escudo3.png",
      disponibilidad: true,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Espada Española Real",
      tipo: "Espada",
      material: "Metal",
      diseno: "antes1500",
      precio: 999,
      stock: 100,
      imagen: "assets/productos/espadas/espada2.png",
      disponibilidad: true,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Espada Feita",
      tipo: "Espada",
      material: "Plastico",
      diseno: "despues1800",
      precio: 9,
      stock: 100,
      imagen: "assets/productos/espadas/espada3.png",
      disponibilidad: true,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Lanza Larga",
      tipo: "Lanza",
      material: "Madera",
      diseno: "antes1500",
      precio: 199,
      stock: 100,
      imagen: "assets/productos/lanza/lanza2.png",
      disponibilidad: true,
      cantidad: this.c,
    },

    {
      id: this.i++,
      nombre: "Lanza de Caballero",
      tipo: "Lanza",
      material: "Plastico",
      diseno: "despues1800",
      precio: 19,
      stock: 100,
      imagen: "assets/productos/lanza/lanza3.png",
      disponibilidad: true,
      cantidad: this.c,
    },

  ]
  mostrarProductos: Producto[] = [];

  constructor(private carritoService: servicioCarrito, private favoritoService: ServicioFavoritos) {
    this.mostrarProductos = this.productos
  }

  filtrosActivos: { tipo: string, valor: string }[] = [];

  ngOnInit(): void {
    this.productos
  }

  addProducto(p: Producto) {
    console.log("se agrego el producto " + p.nombre + " al carrito")
    this.carritoService.add(p);
  }

  filtro(filtro: string, p: string) {

    const existe = this.filtrosActivos.some(
      f => f.tipo === filtro
    );

    if (!existe) {
      this.filtrosActivos.push({
        tipo: filtro,
        valor: p
      });
    } else {
      this.filtrosActivos = this.filtrosActivos.map(f =>
        f.tipo === filtro ? { tipo: filtro, valor: p } : f
      );
    }

    this.aplicarFiltros();
  }

  aplicarFiltros() {
    let resultado = [...this.productos];

    this.filtrosActivos.forEach(f => {
      switch (f.tipo) {
        case 'cat':
          resultado = resultado.filter(
            prod => prod.tipo.toLowerCase() === f.valor.toLowerCase()
          );
          break;
        case 'material':
          resultado = resultado.filter(
            prod => prod.material.toLowerCase() === f.valor.toLowerCase()
          );
          break;
        case 'diseno':
          resultado = resultado.filter(
            prod => prod.diseno.toLowerCase() === f.valor.toLowerCase()
          );
          break;
      }
    });

    this.mostrarProductos = resultado;
  }

  eliminarFiltro(index: number) {
    this.filtrosActivos.splice(index, 1);
    if (this.filtrosActivos.length === 0) {
      this.mostrarProductos = this.productos;
    } else {
      this.aplicarFiltros();
    }
  }

  mostrarNombreFiltro(tipo: string, valor: string): string {
    let nombre = '';

    switch (valor.toLowerCase()) {
      case 'antes1500':
        nombre = '-1500';
        break;
      case 'entre1500':
        nombre = '1500 - 1800';
        break;
      case 'despues1800':
        nombre = '+1800';
        break;
      default:
        nombre = valor.charAt(0).toUpperCase() + valor.slice(1);
        break;
    }

    switch (tipo) {
      case 'cat':
        return `Categoría: ${nombre}`;
      case 'material':
        return `Material: ${nombre}`;
      case 'diseno':
        return `Diseño: ${nombre}`;
      default:
        return nombre;
    }
  }

  filtroPrecio(min: string, max: string) {
    let numberMin = parseInt(min)
    let numberMax = parseInt(max)

    if (numberMin && numberMax) {
      this.mostrarProductos = this.productos.filter(prod => prod.precio >= numberMin && prod.precio <= numberMax)
    } else if (numberMin && !numberMax) {
      this.mostrarProductos = this.productos.filter(prod => prod.precio >= numberMin)
    } else if (numberMax && !numberMin) {
      this.mostrarProductos = this.productos.filter(prod => prod.precio <= numberMax)
    } else {
      this.mostrarProductos = this.productos
    }
  }

  isFavorito(p: Producto): any {
    return this.favoritoService.isFavorito(p)
  }

  toggleFav(p: Producto) {
    if (this.isFavorito(p)) {
      this.favoritoService.add(p)
    } else {
      this.favoritoService.delete(p)
    }
  }

}
