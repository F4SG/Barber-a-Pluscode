import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Turno {
  cliente: string;
  fecha: Date;
  servicio: string;
}

@Injectable({ providedIn: 'root' })
export class ReservaService {
  private turnoSource = new BehaviorSubject<Turno | null>(null);
  turnoActual$ = this.turnoSource.asObservable();

  establecerTurno(turno: Turno) { this.turnoSource.next(turno); }
  limpiar() { this.turnoSource.next(null); }
}

