using GestionCursosApi.Models;

namespace GestionCursosApi.Services
{
    /// <summary>
    /// Servicio que gestiona los cursos usando una lista en memoria.
    /// </summary>
    public class CursoService
    {
        // Lista en memoria con 3 cursos iniciales
        private readonly List<Curso> _cursos = new()
        {
            new Curso { Id = 1, Nombre = "Desarrollo de Aplicaciones Web Avanzado", Docente = "Ing. Carlos Mendoza", Activo = true },
            new Curso { Id = 2, Nombre = "Base de Datos II", Docente = "Ing. María Salazar", Activo = true },
            new Curso { Id = 3, Nombre = "Redes de Computadoras", Docente = "Ing. Jorge Paredes", Activo = false }
        };

        /// <summary>Obtiene todos los cursos.</summary>
        public List<Curso> ObtenerTodos()
        {
            return _cursos;
        }

        /// <summary>Obtiene un curso por su id. Devuelve null si no existe.</summary>
        public Curso? ObtenerPorId(int id)
        {
            return _cursos.FirstOrDefault(c => c.Id == id);
        }

        /// <summary>Agrega un nuevo curso asignándole el siguiente id disponible.</summary>
        public Curso Agregar(Curso curso)
        {
            curso.Id = _cursos.Count > 0 ? _cursos.Max(c => c.Id) + 1 : 1;
            _cursos.Add(curso);
            return curso;
        }

        /// <summary>Actualiza un curso existente. Devuelve false si no existe.</summary>
        public bool Actualizar(int id, Curso cursoActualizado)
        {
            var curso = ObtenerPorId(id);
            if (curso == null)
            {
                return false;
            }

            curso.Nombre = cursoActualizado.Nombre;
            curso.Docente = cursoActualizado.Docente;
            curso.Activo = cursoActualizado.Activo;
            return true;
        }

        /// <summary>Elimina un curso por su id. Devuelve false si no existe.</summary>
        public bool Eliminar(int id)
        {
            var curso = ObtenerPorId(id);
            if (curso == null)
            {
                return false;
            }

            _cursos.Remove(curso);
            return true;
        }
    }
}
