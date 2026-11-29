import { Component } from '@angular/core';

/**
 * Componente de pie de página: muestra un texto informativo e institucional.
 */
@Component({
  selector: 'app-pie-pagina',
  standalone: true,
  imports: [],
  templateUrl: './pie-pagina.component.html',
  styleUrl: './pie-pagina.component.css'
})
export class PiePaginaComponent {
  anio: number = new Date().getFullYear();
  institucion: string = 'Universidad de Guayaquil — Facultad de Ciencias Matemáticas y Físicas';
}
