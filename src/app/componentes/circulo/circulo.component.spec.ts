import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonImg,
  IonInput,
  IonText,
} from '@ionic/angular/standalone';
import { Circulo } from '../../modelos/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg,
    IonInput,
    IonButton,
    IonText,
  ],
})
export class CirculoComponent {
  circuloForm = new FormGroup({
    radio: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
  });

  perimetro: number | null = null;
  mostrarResultado = false;

  calcularPerimetro(): void {
    if (this.circuloForm.invalid) {
      this.circuloForm.markAllAsTouched();
      return;
    }

    const radio = Number(this.circuloForm.value.radio);
    const figura = new Circulo(radio);
    this.perimetro = figura.calcularPerimetro();
    this.mostrarResultado = true;
  }
}