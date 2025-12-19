import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  // Var form
  peso: number = 0;
  altura: number = 0;
  edad: number = 0;
  genero: string = '';

  // Var result
  imc: number = 0;
  categoria: string = '';
  colorTarjeta: string = ''; // colores para resulta
  mostrarResultado: boolean = false;

  constructor() {}

  calcularIMC() {
    // Validp datos
    if (this.peso > 0 && this.altura > 0) {
      
      // Calculo IMC (peso / altura al cuadrado)
      this.imc = this.peso / (this.altura * this.altura);
      
      // Redondear
      this.imc = parseFloat(this.imc.toFixed(1));

      // Categoría y color 
      if (this.imc < 18.5) {
        this.categoria = 'Bajo Peso';
        this.colorTarjeta = 'primary'; // Azul
      } 
      else if (this.imc >= 18.5 && this.imc < 25) {
        this.categoria = 'Normal';
        this.colorTarjeta = 'success'; // Verde
      } 
      else if (this.imc >= 25 && this.imc < 30) {
        this.categoria = 'Sobrepeso';
        this.colorTarjeta = 'warning'; // Amarillo
      } 
      else {
        this.categoria = 'Obesidad';
        this.colorTarjeta = 'danger'; // Rojo
      }

      this.mostrarResultado = true;
    }
  }

  //limpio tofo
  limpiar() {
    this.peso = 0;
    this.altura = 0;
    this.edad = 0;
    this.genero = '';
    this.mostrarResultado = false;
  }
}
