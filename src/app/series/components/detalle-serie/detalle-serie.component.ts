import { Component, inject, OnInit, signal } from '@angular/core';
import { Series } from '../../interfaces/series.dto';
import { SeriesService } from '../../services/series.service';
import { ActivatedRoute, Router } from '@angular/router';
import { tap } from 'rxjs';

@Component({
  selector: 'app-detalle-serie.component',
  imports: [],
  templateUrl: './detalle-serie.component.html',
})
export class DetalleSerieComponent implements OnInit { 
  private serviceSerie=inject(SeriesService)
   serie=signal<Series |null>(null);
  private routeractive = inject(ActivatedRoute);
  private route=inject(Router)
  busqueda: number = 0;

ngOnInit(): void {
  this.routeractive.paramMap.subscribe(params => {
    const idParam = params.get('idSerie') ?? '0';
    this.busqueda = parseInt(idParam);

    if(this.busqueda!=0){
      this.getSeriesById(this.busqueda)
    }
  });
}


   getSeriesById(idSerie:number){
    this.serviceSerie.getSerieById(idSerie).pipe(
      tap((response )=> this.serie.set(response))
    ).subscribe()
  }

    redireccionaraPersonasBySerie(){

      this.route.navigateByUrl('/personajes/'+this.busqueda)

    
  }
}
