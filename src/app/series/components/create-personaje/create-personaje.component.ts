import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { Series } from '../../interfaces/series.dto';
import { delay, tap } from 'rxjs';
import { SeriesService } from '../../services/series.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Personaje } from '../../interfaces/personajes.dto';
import { PersonajeService } from '../../services/personaje.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-create-personaje',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './create-personaje.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreatePersonajeComponent implements OnInit {
  
  private serviceSerie=inject(SeriesService)
  private personjesservice=inject(PersonajeService)
  private route=inject(Router)
   series=signal<Series[]>([]);
   
   fb=inject(FormBuilder)
   personaje=signal<Personaje>({
    idPersonaje:0,
    nombre:'',
    imagen:'',
    idSerie:0
   })

   personajeForm:FormGroup=this.fb.group({
    idPersonaje:[''],
    nombre:['',[Validators.required]],
    imagen:['',[Validators.required]],
    idSerie:['',Validators.required]
   })

  ngOnInit(): void {
    this.getSeries()
   }


  getSeries(){
    this.serviceSerie.getSeries().pipe(
      tap((response )=> this.series.set(response))
    ).subscribe()
  }

  onSubmit(){

    if(this.personajeForm.invalid){

      this.personajeForm.markAllAsTouched();
      return;
    }

    const {nombre,imagen,idSerie}=this.personajeForm.value

    const nuevoPersonaje:Personaje = {
       idPersonaje:0,
       nombre:nombre,
       imagen:imagen,
       idSerie:Number(idSerie)

    }

    this.personjesservice.createPersonaje(nuevoPersonaje).pipe(
      tap(()=>{
        this.personajeForm.reset();
        
      }),
      delay(5000),
      tap(() => this.route.navigateByUrl('/personajes/'+ nuevoPersonaje.idSerie))

    ).subscribe()

  }

 }
