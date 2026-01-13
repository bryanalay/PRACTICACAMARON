import { Component, effect, inject, input } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { PiscinaService } from '../piscina-service';

@Component({
  selector: 'app-camaron-form',
  //se importa reactive module
  imports: [ReactiveFormsModule],
  templateUrl: './camaron-form.html',
  styleUrl: './camaron-form.css',
})
export class CamaronForm {
  //se importa reactive form module, form builder y valdiators
  //en imports:[ReactiveFormsModule] solo reactive form module
  //declaramos e injectamos el form builder y el service
  private fb = inject(FormBuilder);
  private service = inject(PiscinaService)

  piscinaParaEditar = input<any>(null);

  //definimos el controles o validaciond el form
  public miformulario = this.fb.group({
    piscinaId: [0],
    codigo: ['',[Validators.required]],
    hectareas: [0,[Validators.required, Validators.min(1)]]
  })

  constructor(){
    effect(()=>{
      const data = this.piscinaParaEditar()
      if(data){
        this.miformulario.patchValue({
          piscinaId: data.piscinaId,
          codigo: data.codigo,
          hectareas: data.hectareas
        })
      }
    })
  }

  guardar(){
    console.log('form ',this.miformulario);

    if(this.miformulario.invalid){
      this.miformulario.markAllAsTouched();
      return;
    }

    const datos = this.miformulario.value;

    console.log('datos ',datos);
    this.service.guardar(datos as any).subscribe({
      next: (res)=>{
        alert('Guardado con exito')
        console.log('respuesta del servicio ',res);
        this.miformulario.reset()
      },
      error: (err) => alert('Error al guardar '+err.error)
    })
  }

  editar(){
    const datos = this.miformulario.value;

    this.service.editar(datos as any).subscribe({
      next: (res)=>{
        alert('Editado con exito')
      },
      error: (err)=>{
        alert('Error al editar: '+err.error)
      }
    })
  }
}
