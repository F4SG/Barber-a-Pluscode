import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { CalendarioComponent } from './calendario/calendario.component';
import { FormularioReservaComponent } from './formulario-reserva/formulario-reserva.component';
import { ConfirmacionTurnoComponent } from './confirmacion-turno/confirmacion-turno.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { HomeComponent } from './home/home.component';
import { ServiciosComponent } from './servicios/servicios.component';

@NgModule({
  declarations: [
    AppComponent,
    CalendarioComponent,
    FormularioReservaComponent,
    ConfirmacionTurnoComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    ServiciosComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}

