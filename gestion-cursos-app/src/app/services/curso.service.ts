import { Injectable } from '@angular/core';
import { Curso } from '../models/curso';

/**
 * Servicio que gestiona los cursos en el frontend con una lista en memoria.
 * (El consumo real del backend con HttpClient queda fuera del alcance
 * del primer parcial; este servicio replica la misma lógica CRUD.)
 */
@Injectable({
  providedIn: 'root'
})
export class CursoService {

  private cursos: Curso[] = [
    { id: 1, nombre: 'Desarrollo de Aplicaciones Web Avanzado', docente: 'Ing. Carlos Mendoza', activo: true },
    { id: 2, nombre: 'Base de Datos II', docente: 'Ing. María Salazar', activo: true },
    { id: 3, nombre: 'Redes de Computadoras', docente: 'Ing. Jorge Paredes', activo: false }
  ];

  /** Devuelve la lista de cursos. */
  obtenerCursos(): Curso[] {
    return this.cursos;
  }

  /** Agrega un curso asignándole el siguiente id disponible. */
  agregarCurso(nombre: string, docente: string, activo: boolean): void {
    const nuevoId = this.cursos.length > 0
      ? Math.max(...this.cursos.map(c => c.id)) + 1
      : 1;
    this.cursos.push({ id: nuevoId, nombre, docente, activo });
  }

  /** Elimina un curso por su id. */
  eliminarCurso(id: number): void {
    const indice = this.cursos.findIndex(c => c.id === id);
    if (indice !== -1) {
      this.cursos.splice(indice, 1);
    }
  }

  /** Cambia el estado activo/inactivo de un curso. */
  cambiarEstado(id: number): void {
    const curso = this.cursos.find(c => c.id === id);
    if (curso) {
      curso.activo = !curso.activo;
    }
  }
}
