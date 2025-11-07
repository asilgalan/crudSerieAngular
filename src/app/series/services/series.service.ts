import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Series } from '../interfaces/series.dto';
import { environment } from '../../environments/environments';
import { Personaje } from '../interfaces/personajes.dto';

@Injectable({providedIn: 'root'})
export class SeriesService {
    
    private http=inject(HttpClient);
    private url=environment.apiUrl;

    getSeries():Observable<Series[]>{

        return this.http.get<Series[]>(this.url+"/api/series").pipe(
            tap(
                (response) => console.log(response)
             )
        )
    }
    
    getPersonajeByIdSerie(idSerie:number):Observable<Personaje[]>{
      return this.http.get<Personaje[]>(this.url+"/api/Series/PersonajesSerie/"+idSerie).pipe(
        tap((response) => console.log("PERSONAJES DE UNA SERIE"+response)
        )
      )
    }

    getSerieById(idSerie:number):Observable<Series>{
      return this.http.get<Series>(this.url+"/api/Series/"+idSerie).pipe(
        tap((response) => console.log("SERIE BY ID : "+response)
        )
      )
    }
  

}