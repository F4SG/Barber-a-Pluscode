import { Component, ViewChild } from '@angular/core';
import { FormularioReservaComponent } from './formulario-reserva/formulario-reserva.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false
})
export class AppComponent {
  @ViewChild('formulario') formulario!: FormularioReservaComponent;
  servicios = ['Corte clásico', 'Afeitado', 'Tintura', 'Corte + barba'];
}

