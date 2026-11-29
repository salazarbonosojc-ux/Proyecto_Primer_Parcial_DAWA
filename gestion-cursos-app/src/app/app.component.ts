import { Component } from '@angular/core';
import { EncabezadoComponent } from './components/encabezado/encabezado.component';
import { FormularioCursoComponent } from './components/formulario-curso/formulario-curso.component';
import { ListaCursosComponent } from './components/lista-cursos/lista-cursos.component';
import { PiePaginaComponent } from './components/pie-pagina/pie-pagina.component';

/**
 * Componente raíz: organiza la vista en encabezado,
 * formulario, lista de cursos y pie de página.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    EncabezadoComponent,
    FormularioCursoComponent,
    ListaCursosComponent,
    PiePaginaComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'gestion-cursos-app';
}
