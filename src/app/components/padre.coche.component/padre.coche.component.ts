import { Component } from '@angular/core';
import Coche from '../../models/Coche';

@Component({
  selector: 'app-padre.coche',
  standalone: false,
  templateUrl: './padre.coche.component.html',
  styleUrl: './padre.coche.component.css',
})
export class PadreCocheComponent {
  public cochesArray: Array<Coche>;

  constructor() {
    this.cochesArray = [
      new Coche('Toyota', 'Corolla', 0, 20, false),
      new Coche('Honda', 'Civic', 0, 25, false),
      new Coche('Ford', 'Mustang', 0, 30, false),
    ];
  }

}
