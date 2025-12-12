import { Component } from '@angular/core';
import { ReservaService } from '../reserva.service';

@Component({
  selector: 'app-confirmacion-turno',
  templateUrl: './confirmacion-turno.component.html',
  standalone: false
})
export class ConfirmacionTurnoComponent {
  turno$;
  
  // Objeto de precios en Bolivianos (debe coincidir con el del formulario)
  precios: { [key: string]: number } = {
    'Corte clásico': 50,
    'Afeitado': 30,
    'Tintura': 80,
    'Corte + barba': 70
  };

  constructor(private reservaService: ReservaService) {
    this.turno$ = this.reservaService.turnoActual$;
  }

  obtenerPrecio(servicio: string): string {
    const precio = this.precios[servicio] || 0;
    return precio > 0 ? `Bs. ${precio}` : 'N/A';
  }

  formatearFecha(fecha: Date): string {
    if (!fecha) return '';
    
    const opciones: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    
    return new Date(fecha).toLocaleDateString('es-BO', opciones);
  }
}
