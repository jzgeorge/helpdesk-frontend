import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Importamos nuestro componente
import { TicketFormComponent } from './components/ticket-form/ticket-form.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TicketFormComponent], // Lo agregamos aquí
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend-app');
}