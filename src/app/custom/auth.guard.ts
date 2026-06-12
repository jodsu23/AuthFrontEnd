/*
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccesoService } from '../services/acceso.service';
import { catchError, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  debugger;

  const token = localStorage.getItem("token") || "";

  const router = inject(Router);

  // agregar validacion del token
  const accesoService = inject(AccesoService)

  if(token != ""){
    //return true // Antes de implementar la linea de abajo se usaba esta


    return accesoService.validarToken(token).pipe(
      map(data => {

        if(data.isSuccess){
          return true
        }else{
          router.navigate(['']) //  Segun aqui retornara a inicio
          return false;
        }

      })
      ,
      catchError(error =>{
          router.navigate(['']) //  Segun aqui retornara a inicio
          return of(false) ;
      })  //  End cathError


    )


  }else{
    //router.navigateByUrl(""); //Aqui se configuro de inicio de app que va al inicio de sesion

    const url = router.createUrlTree([""]);

    return url;
  }


  //return true;
};

*/

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccesoService } from '../services/acceso.service';
import { catchError, map, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
     debugger;
     const token = localStorage.getItem("token") || "";
     const router = inject(Router);

     const accesoService = inject(AccesoService)
     if(token != ""){
          return accesoService.validarToken(token).pipe(
               map(data => {
                    if(data.isSucess){
                         return true
                    } else{
                         router.navigate([''])
                         return false;
                    }
               }),
               catchError(error => {
                    router.navigate([''])
                         return of(false);
               })
          )
     }else {
          // router.navigateByUrl("");
          // return false
          const url = router.createUrlTree([""])
          return url;
     }
  
};