import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-suma',
  imports: [FormsModule],
  templateUrl: './suma.html',
  styleUrl: './suma.css',
  standalone: true
})
export class Suma {
  suma = 0;
  
  CalcularSuma() {

    const numbInput = document.getElementById("num")as HTMLInputElement;
    const result = document.getElementById("result")as HTMLElement;
    const valor = Number(numbInput.value);
    if (valor === 9) {
      result.innerHTML = "si sabes sumar";
    } if (valor !== 9) {
      result.innerHTML = "no sabes sumar";
    }

}
}
