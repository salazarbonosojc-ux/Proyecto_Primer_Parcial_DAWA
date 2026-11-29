using GestionCursosApi.Services;

var builder = WebApplication.CreateBuilder(args);

// Registro de controladores
builder.Services.AddControllers();

// Registro del servicio de cursos (inyección de dependencias).
// Se usa Singleton para que la lista en memoria se conserve entre peticiones.
builder.Services.AddSingleton<CursoService>();

var app = builder.Build();

// Pipeline de la aplicación
app.UseAuthorization();

app.MapControllers();

app.Run();
