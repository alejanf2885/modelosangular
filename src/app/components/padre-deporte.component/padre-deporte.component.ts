import { Component } from '@angular/core';

@Component({
  selector: 'app-padre-deporte',
  standalone: false,
  templateUrl: './padre-deporte.component.html',
  styleUrl: './padre-deporte.component.css',
})
export class PadreDeporteComponent {
  public deportes: Array<string> 
  public mensaje: string;
  public deporteSeleccionadoPadre: string = '';

  constructor() {
    this.mensaje = ''
    this.deportes = ['Fútbol', 'Baloncesto', 'Tenis', 'Natación'];
  };

  seleccionarFavoritoPadre(event: any) : void {
    this.deporteSeleccionadoPadre = event;
  }


}
