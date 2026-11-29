import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CursoService } from '../../services/curso.service';

/**
 * Componente de formulario: permite registrar un nuevo curso
 * (nombre, docente y estado) usando ngModel (two-way binding).
 */
@Component({
  selector: 'app-formulario-curso',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario-curso.component.html',
  styleUrl: './formulario-curso.component.css'
})
export class FormularioCursoComponent {

  // Campos del formulario enlazados con ngModel
  nombre: string = '';
  docente: string = '';
  activo: boolean = true;

  // Bandera para mostrar un mensaje de confirmación con *ngIf
  mensajeExito: boolean = false;

  constructor(private cursoService: CursoService) {}

  /** Evento (click) del botón Guardar: registra el curso. */
  guardar(): void {
    if (this.nombre.trim() === '' || this.docente.trim() === '') {
      return;
    }

    this.cursoService.agregarCurso(this.nombre.trim(), this.docente.trim(), this.activo);

    // Limpia el formulario y muestra confirmación temporal
    this.nombre = '';
    this.docente = '';
    this.activo = true;
    this.mensajeExito = true;
    setTimeout(() => this.mensajeExito = false, 3000);
  }

  /** Validación simple: el botón se habilita solo con datos completos. */
  get formularioValido(): boolean {
    return this.nombre.trim() !== '' && this.docente.trim() !== '';
  }
}
