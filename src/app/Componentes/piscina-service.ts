import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

interface PiscinaInterface {
  piscinaId: number,
  codigo: string,
  hectareas: number
}

@Injectable({
  providedIn: 'root',
})
export class PiscinaService {
  //declaro el cliente http
  private http = inject(HttpClient)
  //declaro la url para la peticion
  private url = "https://localhost:7059/api/Piscina/"

  //declaro el signals para guardar la respuesta
  //public piscinas = signal<PiscinaInterface[]>([]);


  //declaro metodo
  obtenerPiscinas():Observable<PiscinaInterface[]>{
    return this.http.get<PiscinaInterface[]>(`${this.url}todas`);
  }

  deletePiscina(id:number): Observable<void>{
    return this.http.delete<void>(`${this.url}delete?piscinaid=${id}`);
  }

  guardar(piscina:PiscinaInterface):Observable<void>{
    return this.http.post<void>(`${this.url}savePiscina`, piscina);
    //return this.http.delete<void>(`${this.url}delete?piscinaid=${piscina}`);

  }

  editar(piscina:PiscinaInterface){
    return this.http.patch<void>(`${this.url}editar`, piscina);
  }
}
