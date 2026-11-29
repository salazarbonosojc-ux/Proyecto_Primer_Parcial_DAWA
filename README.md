# Proyecto Integrador — Sistema Web de Gestión de Cursos

Proyecto del primer parcial de **Desarrollo de Aplicaciones Web Avanzado**.
Frontend en **Angular 18** + backend en **ASP.NET Core 8 Web API** (lista en memoria, sin base de datos).

## Estructura

```
proyecto-integrador/
├── GestionCursosApi/        → Backend ASP.NET Core Web API
│   ├── Models/Curso.cs          (entidad: Id, Nombre, Docente, Activo)
│   ├── Services/CursoService.cs (lista en memoria con 3 cursos + CRUD)
│   ├── Controllers/CursosController.cs (endpoints /api/cursos)
│   └── Program.cs               (registro del servicio con AddSingleton)
├── gestion-cursos-app/      → Frontend Angular
│   └── src/app/
│       ├── components/encabezado/        (título y subtítulo, interpolación)
│       ├── components/formulario-curso/  (ngModel, validación, (click))
│       ├── components/lista-cursos/      (*ngFor, *ngIf, eventos (click))
│       ├── components/pie-pagina/        (texto institucional)
│       ├── models/curso.ts               (interfaz Curso)
│       └── services/curso.service.ts     (lista en memoria del frontend)
└── Pruebas_Postman_GestionCursos.postman_collection.json
```

## Requisitos

- .NET SDK 8.0 → https://dotnet.microsoft.com/download/dotnet/8.0
- Node.js 18+ y npm → https://nodejs.org
- Postman (para las pruebas del backend)

## Cómo ejecutar el backend

```bash
cd GestionCursosApi
dotnet run
```

La consola muestra el puerto (por defecto `http://localhost:5013`).
Prueba rápida en el navegador: `http://localhost:5013/api/cursos`

### Endpoints

| Método | Ruta              | Respuesta correcta        |
|--------|-------------------|---------------------------|
| GET    | /api/cursos       | 200 + lista de cursos     |
| GET    | /api/cursos/{id}  | 200 + curso (404 si no existe) |
| POST   | /api/cursos       | 201 + curso creado con id |
| PUT    | /api/cursos/{id}  | 204 (404 si no existe)    |
| DELETE | /api/cursos/{id}  | 204 (404 si no existe)    |

### Pruebas en Postman

1. Abre Postman → Import → selecciona `Pruebas_Postman_GestionCursos.postman_collection.json`.
2. Si tu API corre en otro puerto, edita la variable `baseUrl` de la colección.
3. Ejecuta las 5 peticiones en orden y toma las capturas para el PDF.

## Cómo ejecutar el frontend

```bash
cd gestion-cursos-app
npm install
npm start
```

Abre `http://localhost:4200`.

> Nota: según el alcance del primer parcial, el frontend **no** consume el backend
> con HttpClient; usa su propio servicio con lista en memoria (`curso.service.ts`)
> que replica la misma lógica CRUD.

## Conceptos de Angular evidenciados

- **Interpolación**: `{{ titulo }}`, `{{ curso.nombre }}`, `{{ cursos.length }}`
- **\*ngFor**: filas de la tabla de cursos
- **\*ngIf**: mensaje de lista vacía, badge Activo/Inactivo (con `else`), alerta de éxito, vista previa
- **(click)**: botones Guardar, Cambiar estado y Eliminar
- **ngModel**: campos nombre, docente y estado del formulario
- **Componentes**: encabezado, formulario, lista y pie de página (standalone)
- **Bootstrap 5** + estilos propios en `styles.css`
- **Servicio inyectado** compartido entre formulario y lista
