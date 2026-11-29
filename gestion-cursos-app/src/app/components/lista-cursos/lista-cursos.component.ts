import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Curso } from '../../models/curso';
import { CursoService } from '../../services/curso.service';

/**
 * Componente de lista de cursos: muestra los cursos en una tabla
 * con id, nombre, docente y estado (activo/inactivo).
 * Usa *ngFor, *ngIf y eventos (click).
 */
@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-cursos.component.html',
  styleUrl: './lista-cursos.component.css'
})
export class ListaCursosComponent {

  // Inyección del servicio de cursos
  constructor(private cursoService: CursoService) {}

  /** Lista de cursos leída desde el servicio. */
  get cursos(): Curso[] {
    return this.cursoService.obtenerCursos();
  }

  /** Evento (click): elimina un curso. */
  eliminar(id: number): void {
    this.cursoService.eliminarCurso(id);
  }

  /** Evento (click): activa o desactiva un curso. */
  cambiarEstado(id: number): void {
    this.cursoService.cambiarEstado(id);
  }
}
