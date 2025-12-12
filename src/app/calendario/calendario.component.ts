import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-calendario',
  templateUrl: './calendario.component.html',
  standalone: false
})
export class CalendarioComponent {
  @Output() fechaSeleccionada = new EventEmitter<Date>();
  emitirFecha() { this.fechaSeleccionada.emit(new Date()); }
}

