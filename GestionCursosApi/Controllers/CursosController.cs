using GestionCursosApi.Models;
using GestionCursosApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace GestionCursosApi.Controllers
{
    /// <summary>
    /// Controlador que expone los endpoints CRUD de cursos.
    /// Ruta base: /api/cursos
    /// </summary>
    [ApiController]
    [Route("api/cursos")]
    public class CursosController : ControllerBase
    {
        private readonly CursoService _cursoService;

        // El servicio llega por inyección de dependencias (registrado en Program.cs)
        public CursosController(CursoService cursoService)
        {
            _cursoService = cursoService;
        }

        // GET /api/cursos
        [HttpGet]
        public ActionResult<List<Curso>> ObtenerTodos()
        {
            return Ok(_cursoService.ObtenerTodos());
        }

        // GET /api/cursos/{id}
        [HttpGet("{id}")]
        public ActionResult<Curso> ObtenerPorId(int id)
        {
            var curso = _cursoService.ObtenerPorId(id);
            if (curso == null)
            {
                return NotFound(new { mensaje = $"No existe un curso con id {id}" });
            }
            return Ok(curso);
        }

        // POST /api/cursos
        [HttpPost]
        public ActionResult<Curso> Agregar([FromBody] Curso curso)
        {
            var nuevoCurso = _cursoService.Agregar(curso);
            return CreatedAtAction(nameof(ObtenerPorId), new { id = nuevoCurso.Id }, nuevoCurso);
        }

        // PUT /api/cursos/{id}
        [HttpPut("{id}")]
        public IActionResult Actualizar(int id, [FromBody] Curso curso)
        {
            var actualizado = _cursoService.Actualizar(id, curso);
            if (!actualizado)
            {
                return NotFound(new { mensaje = $"No existe un curso con id {id}" });
            }
            return NoContent();
        }

        // DELETE /api/cursos/{id}
        [HttpDelete("{id}")]
        public IActionResult Eliminar(int id)
        {
            var eliminado = _cursoService.Eliminar(id);
            if (!eliminado)
            {
                return NotFound(new { mensaje = $"No existe un curso con id {id}" });
            }
            return NoContent();
        }
    }
}
