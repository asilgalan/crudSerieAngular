import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SeriesService } from '../../services/series.service';
import { Series } from '../../interfaces/series.dto';
import { Observable, single, tap } from 'rxjs';
import { PersonajeService } from '../../services/personaje.service';
import { Personaje } from '../../interfaces/personajes.dto';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators,  } from '@angular/forms';

@Component({
  selector: 'app-editar-personaje',
  imports: [ReactiveFormsModule],
  templateUrl: './editar-personaje.component.html',

})
export class EditarPersonajeComponent {

    private serviceSerie=inject(SeriesService)
    private servicePersonaje=inject(PersonajeService)
    fb=inject(FormBuilder)

    editarPersonaje:FormGroup=this.fb.group({
      idPersonaje:['',[Validators.required]],
      idSerie:['',[Validators.required]]

    })
    
   series=signal<Series[]>([]);
   personajes=signal<Personaje[]>([])
   personaje=signal<Personaje | null >(null)
    serie=signal<Series | null>(null);
   nombre:string=''
   imagen:string=''


  ngOnInit(): void {
    this.getSeries()
    this.getPersonajes();
    
   }


  getSeries(){
    this.serviceSerie.getSeries().pipe(
      tap((response )=> this.series.set(response))
    ).subscribe()
  }
  getPersonajes(){
    this.servicePersonaje.getPersonaje().pipe(
      tap((response )=> this.personajes.set(response))

    ).subscribe()
  }

  onSubmit(){

    if(this.editarPersonaje.invalid){
      this.editarPersonaje.markAllAsTouched();
      return;
    }


    const {idPersonaje,idSerie}=this.editarPersonaje.value;
     
  this.getPersonajeById(idPersonaje);
    const editPersonaje:Personaje={
      idPersonaje:idPersonaje,
      idSerie:idSerie,
      nombre:this.nombre,
      imagen:this.imagen,
    }

    this.servicePersonaje.UpdatePersonaje(idPersonaje,idSerie).subscribe()
    

  }

 getPersonajeById(idPersonaje:number){
 this.servicePersonaje.getPersonajeById(idPersonaje).pipe(
      tap((response) =>{
        this.imagen=response.imagen
        this.nombre=response.nombre
        this.personaje.set(response)
      })
     ).subscribe()
    }
 getSerieById(idSerie:number){
 this.serviceSerie.getSerieById(idSerie).pipe(
      tap((response) =>{
        this.serie.set(response)
  
      })
     ).subscribe()
    }

PersonajeChange(){
    const idPersonaje = this.editarPersonaje.get('idPersonaje')?.value;
   this.getPersonajeById(idPersonaje)
}

SerieChange(){
  const idSerie = this.editarPersonaje.get('idSerie')?.value;
   this.getSerieById(idSerie)
}
  
 }
