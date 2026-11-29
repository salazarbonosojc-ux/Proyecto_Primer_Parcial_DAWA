import { Component } from '@angular/core';

/**
 * Componente de encabezado: muestra el nombre del sistema
 * y un subtítulo relacionado con la asignatura.
 */
@Component({
  selector: 'app-encabezado',
  standalone: true,
  imports: [],
  templateUrl: './encabezado.component.html',
  styleUrl: './encabezado.component.css'
})
export class EncabezadoComponent {
  titulo: string = 'Sistema de Gestión de Cursos';
  subtitulo: string = 'Proyecto Primer Parcial — Desarrollo de Aplicaciones Web Avanzado';
}
