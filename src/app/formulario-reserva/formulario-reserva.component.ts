import { Component, Input } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ReservaService, Turno } from '../reserva.service';

@Component({
  selector: 'app-formulario-reserva',
  templateUrl: './formulario-reserva.component.html',
  standalone: false
})
export class FormularioReservaComponent {
  @Input() servicios: string[] = [];
  fechaSeleccionada!: Date;
  
  // Objeto de precios en Bolivianos
  precios: { [key: string]: number } = {
    'Corte clásico': 50,
    'Afeitado': 30,
    'Tintura': 80,
    'Corte + barba': 70
  };

  constructor(private reservaService: ReservaService) {}

  recibirFecha(fecha: Date) { 
    this.fechaSeleccionada = fecha; 
  }

  obtenerPrecio(servicio: string): number {
    return this.precios[servicio] || 0;
  }

  obtenerPrecioFormateado(servicio: string): string {
    const precio = this.obtenerPrecio(servicio);
    return precio > 0 ? `Bs. ${precio}` : '';
  }

  reservar(form: NgForm) {
    if (form.valid && this.fechaSeleccionada) {
      const turno: Turno = {
        cliente: form.value.cliente,
        fecha: this.fechaSeleccionada,
        servicio: form.value.servicio
      };
      this.reservaService.establecerTurno(turno);
      form.reset();
      this.fechaSeleccionada = null as any;
    }
  }
}
