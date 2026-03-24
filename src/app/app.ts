import { Component, OnInit } from '@angular/core';
import { ApiService } from './services/api';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  title = 'Listado de Usuarios desde la API';

  post: any [] = [];

  //Paginación
  paginaActual: number = 1;
  itemsPorPagina: number = 5;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.cargarPosts();
  }

  cargarPosts() {
    this.apiService.getUsers().subscribe({
      next: (data: any) => {
        this.post = data;
        this.errorMensaje = '';
      },
      error: (error: any) => {
        this.errorMensaje = 'Error al cargar los datos, Intente nuevamente';
        console.error(error);
      }
    });
  }

  get postPaginados() {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    return this.post.slice(inicio, inicio + this.itemsPorPagina);
  }

  siguientePagina() {
    if((this.paginaActual * this.itemsPorPagina < this.post.length)) {
      this.paginaActual++;
    }
  }

  paginaAnterior() {
    if(this.paginaActual > 1) {
      this.paginaActual--;
    }
  }

  errorMensaje: string = '';
}
