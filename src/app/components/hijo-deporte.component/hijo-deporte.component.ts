import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-hijo-deporte',
  standalone: false,
  templateUrl: './hijo-deporte.component.html',
  styleUrl: './hijo-deporte.component.css',
})
export class HijoDeporteComponent {
  @Input() sport!: string;
  @Output() deporteSeleccionado: EventEmitter<any> = new EventEmitter<any>();

  constructor() {
    
  };

  seleccionarDeporte(): void {
    this.deporteSeleccionado.emit(this.sport);
  }
}
