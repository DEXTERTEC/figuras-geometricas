import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonCard } from '@ionic/angular/ion-card';
import { IonCardHeader } from '@ionic/angular/ion-card-header';
import { IonCardSubtitle } from '@ionic/angular/ion-card-subtitle';
import { IonCardTitle } from '@ionic/angular/ion-card-title';
import { IonCardContent } from '@ionic/angular/ion-card-content';
import { IonImg } from '@ionic/angular/ion-img';
import { IonInput } from '@ionic/angular/ion-input';
import { IonButton } from '@ionic/angular/ion-button';
import { IonText } from '@ionic/angular/ion-text';
import { TrianguloEscaleno } from '../../modelos/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonCard,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonCardContent,
    IonImg,
    IonInput,
    IonButton,
    IonText,
  ],
})
export class TrianguloComponent {
  trianguloForm = new FormGroup({
    ladoA: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
    ladoB: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
    ladoC: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
  });

  perimetro: number | null = null;
  mostrarResultado = false;

  calcularPerimetro(): void {
    if (this.trianguloForm.invalid) {
      this.trianguloForm.markAllAsTouched();
      return;
    }

    const { ladoA, ladoB, ladoC } = this.trianguloForm.value;
    const triangulo = new TrianguloEscaleno(Number(ladoA), Number(ladoB), Number(ladoC));
    this.perimetro = triangulo.calcularPerimetro();
    this.mostrarResultado = true;
  }
}