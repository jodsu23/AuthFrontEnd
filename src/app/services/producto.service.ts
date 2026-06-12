import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../settings/appsetting';
import { ResponseProducto } from '../interfaces/ResponseProducto';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  //  #1  Inicia
    private http = inject(HttpClient)
    private baseUrl:string = appsettings.apiUrl;
  //  #1  Termina

  constructor() { }

  //  #2  Inicia
  //  Se crea el primer servicio
  lista():Observable<ResponseProducto>{
    return this.http.get<ResponseProducto>(`${this.baseUrl}Producto/Lista`)
  }
  //  #2  T

}
