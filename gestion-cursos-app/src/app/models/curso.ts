/**
 * Modelo que representa un curso en el frontend.
 * Coincide con la entidad Curso del backend (ASP.NET Core Web API).
 */
export interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}
