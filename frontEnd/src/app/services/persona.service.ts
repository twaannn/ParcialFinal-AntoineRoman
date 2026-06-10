import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Se agrega canalPreferido a la interfaz Persona para representar 
// el nuevo campo recibido desde la API y almacenado en la base de datos.
export interface Persona {
  Id: number;
  Nombre: string;
  Edad: number;
  EsEstudiante: boolean;
  Correo: string;
  Telefono: string;
  canalPreferido: string;
}

interface PersonaResponse {
  message: string;
  persona: Persona;
}

@Injectable({
  providedIn: 'root'
})
export class PersonaService {
  private apiUrl = 'http://localhost:3000/api/personas';

  constructor(private http: HttpClient) {}

  getPersonas(): Observable<Persona[]> {
    return this.http.get<Persona[]>(this.apiUrl);
  }

  crearPersona(persona: Omit<Persona, 'Id'>): Observable<PersonaResponse> {
    return this.http.post<PersonaResponse>(this.apiUrl, persona);
  }

  actualizarPersona(id: number, persona: Omit<Persona, 'Id'>): Observable<PersonaResponse> {
    return this.http.put<PersonaResponse>(`${this.apiUrl}/${id}`, persona);
  }

  eliminarPersona(id: number): Observable<PersonaResponse> {
    return this.http.delete<PersonaResponse>(`${this.apiUrl}/${id}`);
  }
}