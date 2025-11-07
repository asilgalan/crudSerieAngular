import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Series } from '../interfaces/series.dto';
import { environment } from '../../environments/environments';
import { Personaje } from '../interfaces/personajes.dto';

@Injectable({providedIn: 'root'})
export class PersonajeService {
    
    private http=inject(HttpClient);
    private url=environment.apiUrl;


    createPersonaje(personaje:Personaje):Observable<Personaje>{
        return this.http.post<Personaje>(this.url+"/api/personajes",personaje).pipe(
            tap((response) => console.log("CREADO PERFECTAMENTE"+response )
            )
        )
    }
        UpdatePersonaje(idPersonaje: number, idSerie: number) {
            const urlfull = `${this.url}/api/personajes/${idPersonaje}/${idSerie}`;
            return this.http.put(urlfull, {}).pipe(
                tap((response) => console.log("Update PERFECTAMENTE", response))
            );
        }
        
        getPersonaje():Observable<Personaje[]> {
            const urlfull = `${this.url}/api/personajes`;
            return this.http.get<Personaje[]>(urlfull).pipe(
                tap((response) => console.log("Obtenenido PERFECTAMENTE", response))
            );
        }
        getPersonajeById(idPersonaje:number):Observable<Personaje> {
            const urlfull = `${this.url}/api/personajes/${idPersonaje}`;
            return this.http.get<Personaje>(urlfull).pipe(
                tap((response) => console.log("Obtenenido PERFECTAMENTE por id", response))
            );
        }


    
}