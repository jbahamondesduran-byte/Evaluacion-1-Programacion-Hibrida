import { Component } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { TrianguloEscaleno } from '../models/figuras';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    FormsModule,
    DecimalPipe, 
    IonicModule
  ]
})
export class TrianguloComponent {

  ladoA: number = 0;

  ladoB: number = 0;

  ladoC: number = 0;

  perimetro: number = 0;

  mostrarResultado: boolean = false;

  calcular(): void {

    const triangulo = new TrianguloEscaleno(
      this.ladoA,
      this.ladoB,
      this.ladoC
    );

    this.perimetro = triangulo.calcularPerimetro();

    this.mostrarResultado = true;
  }
}
