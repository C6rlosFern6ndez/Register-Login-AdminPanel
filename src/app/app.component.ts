import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router'; // Importar Router y NavigationEnd
import { NavComponent } from "./components/layouts/nav/nav.component";
import { CommonModule } from '@angular/common'; // Importar CommonModule

@Component({
    selector: 'app-root',
    standalone: true,
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
    imports: [RouterOutlet, NavComponent, CommonModule] // Añadir CommonModule
})
export class AppComponent implements OnInit { // Implementar OnInit
  title = 'adminPanel';
  showNav: boolean = false; // Propiedad para controlar la visibilidad de la barra de navegación

  constructor(private router: Router) {} // Inyectar Router

  ngOnInit(): void {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.showNav = !event.url.includes('/auth'); // Ocultar la barra de navegación en rutas que contengan '/auth'
      }
    });
  }
}
