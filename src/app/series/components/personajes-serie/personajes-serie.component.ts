import { Component, inject, OnInit, signal } from '@angular/core';
import { Series } from '../../interfaces/series.dto';
import { SeriesService } from '../../services/series.service';
import { ActivatedRoute, Router } from '@angular/router';
import { tap } from 'rxjs';
import { Personaje } from '../../interfaces/personajes.dto';

@Component({
  selector: 'app-personajes-serie',
  imports: [],
  templateUrl: './personajes-serie.component.html',

})
export class PersonajesSerieComponent implements OnInit { 

        private serviceSerie=inject(SeriesService)
        personaje=signal<Personaje[]>([]);
        private routeractive = inject(ActivatedRoute);
        private route=inject(Router)
        busqueda: number = 0;

      ngOnInit(): void {
        this.routeractive.paramMap.subscribe(params => {
          const idParam = params.get('idSerie') ?? '0';
          this.busqueda = parseInt(idParam);

          if(this.busqueda!=0){
            this.getPersonajeByIdSerie(this.busqueda);
          }
        });
      }


      getPersonajeByIdSerie(idSerie:number){
        this.serviceSerie.getPersonajeByIdSerie(idSerie).pipe(
          tap((response )=> this.personaje.set(response))
        ).subscribe()
      }

        redireccionaraserie(){
          this.route.navigateByUrl('/series/'+this.busqueda)
         }
}
