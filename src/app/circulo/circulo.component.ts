import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Circulo as CirculoModelo } from '../models/figuras';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    FormsModule,
    DecimalPipe
  ]
})
export class CirculoComponent {

  radio: number = 0;

  perimetro: number = 0;

  mostrarResultado: boolean = false;

  calcular(): void {

    const circulo = new CirculoModelo(this.radio);

    this.perimetro = circulo.calcularPerimetro();

    this.mostrarResultado = true;
  }
}
