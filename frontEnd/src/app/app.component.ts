import { Component, OnInit } from '@angular/core';
import { Persona, PersonaService } from './services/persona.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  personas: Persona[] = [];

  // Se agrega canalPreferido al formulario para poder crear y editar
  personaForm = {
    Nombre: '',
    Edad: 0,
    EsEstudiante: false,
    Correo: '',
    Telefono: '',
    canalPreferido: ''
  };

  editando = false;
  idEditando: number | null = null;
  cargando = false;

  constructor(private personaService: PersonaService) {}

  ngOnInit(): void {
    this.cargarPersonas();
  }

  cargarPersonas(): void {
    this.cargando = true;

    this.personaService.getPersonas().subscribe({
      next: (data) => {
        this.personas = data;
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al cargar personas:', error);
        alert('No se pudieron cargar las personas.');
        this.cargando = false;
      }
    });
  }

  guardarPersona(): void {
    // Se valida que canalPreferido también sea diligenciado antes de guardar.
    if (
      !this.personaForm.Nombre.trim() ||
      this.personaForm.Edad <= 0 ||
      !this.personaForm.Correo.trim() ||
      !this.personaForm.Telefono.trim() ||
      !this.personaForm.canalPreferido.trim()
    ) {
      alert('Por favor completa todos los campos.');
      return;
    }

    // Validación: canalPreferido debe tener mínimo 5 caracteres.
    if (this.personaForm.canalPreferido.trim().length < 5) {
      alert('El canal preferido debe tener mínimo 5 caracteres.');
      return;
    }

    if (this.editando && this.idEditando !== null) {
      this.personaService.actualizarPersona(this.idEditando, this.personaForm).subscribe({
        next: () => {
          this.cargarPersonas();
          this.limpiarFormulario();
        },
        error: (error) => {
          console.error('Error al actualizar persona:', error);
          alert('No se pudo actualizar la persona.');
        }
      });

      return;
    }

    this.personaService.crearPersona(this.personaForm).subscribe({
      next: () => {
        this.cargarPersonas();
        this.limpiarFormulario();
      },
      error: (error) => {
        console.error('Error al crear persona:', error);
        alert('No se pudo crear la persona.');
      }
    });
  }

  editarPersona(persona: Persona): void {
    this.editando = true;
    this.idEditando = persona.Id;

    // Se carga canalPreferido en el formulario para permitir su edición.
    this.personaForm = {
      Nombre: persona.Nombre,
      Edad: persona.Edad,
      EsEstudiante: persona.EsEstudiante,
      Correo: persona.Correo,
      Telefono: persona.Telefono,
      canalPreferido: persona.canalPreferido || ''
    };
  }

  cancelarEdicion(): void {
    this.limpiarFormulario();
  }

  eliminarPersona(id: number): void {
    const confirmar = confirm('¿Seguro que deseas eliminar esta persona?');

    if (!confirmar) return;

    this.personaService.eliminarPersona(id).subscribe({
      next: () => {
        this.cargarPersonas();

        if (this.idEditando === id) {
          this.limpiarFormulario();
        }
      },
      error: (error) => {
        console.error('Error al eliminar persona:', error);
        alert('No se pudo eliminar la persona.');
      }
    });
  }

  limpiarFormulario(): void {
    // Se limpia canalPreferido junto con los demás campos del formulario.
    this.personaForm = {
      Nombre: '',
      Edad: 0,
      EsEstudiante: false,
      Correo: '',
      Telefono: '',
      canalPreferido: ''
    };

    this.editando = false;
    this.idEditando = null;
  }
}