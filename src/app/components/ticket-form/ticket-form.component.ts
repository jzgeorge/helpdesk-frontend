// 1. Agrega ChangeDetectorRef a la importación de Angular core
import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService, Ticket } from '../../services/ticket.service'; 

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket-form.component.html',
  styleUrls: ['./ticket-form.component.css']
})
export class TicketFormComponent implements OnInit {
  
  listaTickets: Ticket[] = [];
  
  ticketActual: Ticket = {
    titulo: '',
    descripcion: '',
    categoria: 'Hardware',
    prioridad: 'Media',
    estado: 'Abierto'
  };

  // 2. Inyecta el ChangeDetectorRef en el constructor
  constructor(
    private ticketService: TicketService,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.cargarTickets();
  }

  cargarTickets(): void {
    this.ticketService.obtenerTickets().subscribe(datos => {
      this.listaTickets = datos;
      // 3. Le decimos a Angular que refresque la pantalla en este exacto momento
      this.cdr.detectChanges(); 
    });
  }

  guardar(): void {
    if(!this.ticketActual.titulo) return;

    this.ticketService.crearTicket(this.ticketActual).subscribe(() => {
      this.cargarTickets();
      
      this.ticketActual = {
        titulo: '', descripcion: '', categoria: 'Hardware', prioridad: 'Media', estado: 'Abierto'
      };
      
      // Aseguramos que la pantalla se limpie tras guardar
      this.cdr.detectChanges(); 
    });
  }

  // Agrega este método al final de tu TicketFormComponent
  marcarResuelto(ticket: Ticket): void {
    if (!ticket.id) return; // Seguridad: verificamos que el ticket tenga un ID
    
    // Creamos una copia del ticket pero le cambiamos el estado a 'Cerrado'
    const ticketActualizado = { ...ticket, estado: 'Cerrado' };

    // Llamamos al servicio para actualizar en la nube
    this.ticketService.actualizarTicket(ticket.id, ticketActualizado).subscribe(() => {
      this.cargarTickets(); // Recargamos la lista para ver los cambios
    });
  }
}