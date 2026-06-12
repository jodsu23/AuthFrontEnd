import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccesoService } from '../../services/acceso.service';
import { Router } from '@angular/router';
import { Login } from '../../interfaces/Login';

// Traernos el modulo de angular material
import {MatCardModule} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  //  #1  Inicia
  private accesoService = inject(AccesoService);
  private router = inject(Router);
  public formBuild = inject(FormBuilder);

  public formLogin: FormGroup = this.formBuild.group({
    correo: ['',Validators.required],
    clave: ['',Validators.required]
  })

  
  iniciarSesion(){
    //  Validar que el formulario session tenga todos los campos completos
    if(this.formLogin.invalid) return;

    //  en caso de campos completo crear un objeto con los valores
    const objeto:Login = {
      correo: this.formLogin.value.correo,
      clave: this.formLogin.value.clave
    }

    //  Ejecutar el servicio entonces
    this.accesoService.login(objeto).subscribe({
      next:(data)=>{
        
        if(data.isSucess){
          localStorage.setItem("token",data.token)
          this.router.navigate(['inicio'])
          
        }else{
          alert("Credenciales son incorrectas")
        }

      },
      error:(error)=>{
        console.log(error.message);
      }

    })

  } // End Iniciar Sesion

  //  Desde aqui va redirigir al formulario de registro
  registrarse(){
    this.router.navigate(['registro'])
  }

}
