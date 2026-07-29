import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Definimos la estructura exacta que tiene nuestro backend en Java
export interface Ticket {
  id?: number;
  titulo: string;
  descripcion: string;
  categoria: string;
  prioridad: string;
  estado: string;
}

@Injectable({ providedIn: 'root' })
export class TicketService {
  // La ruta de tu API de Spring Boot
  //private apiUrl = 'http://localhost:8080/api/tickets';
  private apiUrl = 'https://helpdesk-backend-s5x5.onrender.com/api/tickets';

  constructor(private http: HttpClient) {}

  // Petición GET
  obtenerTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(this.apiUrl);
  }

  // Petición POST
  crearTicket(ticket: Ticket): Observable<Ticket> {
    return this.http.post<Ticket>(this.apiUrl, ticket);
  }

  // Petición PUT para actualizar el estado del ticket
  actualizarTicket(id: number, ticket: Ticket): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/${id}`, ticket);
  }
}