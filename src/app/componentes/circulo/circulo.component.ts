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
    IonCardSubtitle,
    IonCardTitle,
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