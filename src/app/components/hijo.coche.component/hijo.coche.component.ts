import { Component, Input } from '@angular/core';
import Coche from '../../models/Coche';

@Component({
  selector: 'app-hijo-coche',
  standalone: false,
  templateUrl: './hijo.coche.component.html',
  styleUrl: './hijo.coche.component.css',
})
export class HijoCocheComponent {

  @Input() car!: Coche;
  @Input() mensaje: string;

  constructor() {
    this.mensaje = '';
  }


  encenderCoche(): void {
    this.car.estado = !this.car.estado;
    this.mensaje = this.car.estado ? 'El coche ha sido encendido' : 'El coche ha sido apagado';
    if(this.car.estado === false){
      this.car.velocidad = 0;
    }
  }

  comprobarEstado(): boolean {
    if (this.car.estado) {
      this.mensaje = 'El coche está arrancado';
      return true;
    } else {
      this.mensaje = 'El coche está apagado';
      return false;
    }
  }

  acelerarCoche(): void {
    if (this.comprobarEstado()) {
      this.car.velocidad += this.car.aceleracion;
      this.mensaje = `El coche ha acelerado. Velocidad actual: ${this.car.velocidad} km/h`;
    } else {
      this.mensaje = 'No se puede acelerar. El coche está apagado.';
    }

  }
}
