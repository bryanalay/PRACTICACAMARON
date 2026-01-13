import { Component, inject, signal } from '@angular/core';
import { PiscinaService } from '../piscina-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { CamaronForm } from "../camaron-form/camaron-form";

interface CamaronInterface {
  piscinaId: number,
  codigo: string,
  hectareas: number
}
@Component({
  selector: 'app-camaron',
  imports: [CamaronForm],
  standalone: true,
  templateUrl: './camaron.html',
  styleUrl: './camaron.css',
})
export class Camaron {
  private piscinaService = inject(PiscinaService);
  public piscinaSeleccionada = signal<any>(null);

  public piscinas = toSignal(this.piscinaService.obtenerPiscinas())

  eliminarPiscina(id: number) {}

  seleciconarPiscina(piscina:CamaronInterface){
    this.piscinaSeleccionada.set(piscina)
    console.log('seleccionaleste la piscina: ',this.piscinaSeleccionada());
  }
}
