import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path:'',
        loadComponent:() => import('./series/components/home/home.component').then(h => h.HomeComponent)
    },
    {
        path:'series/:idSerie',
        loadComponent:() => import('./series/components/detalle-serie/detalle-serie.component').then(h => h.DetalleSerieComponent)
    },
    {
        path:'personajes/:idSerie',
        loadComponent:() => import('./series/components/personajes-serie/personajes-serie.component').then(h => h.PersonajesSerieComponent)
    },
    {
        path:'create',
        loadComponent:() => import('./series/components/create-personaje/create-personaje.component').then(h => h.CreatePersonajeComponent)
    },
    {
        path:'editar',
        loadComponent:() => import('./series/components/editar-personaje/editar-personaje.component').then(h => h.EditarPersonajeComponent)
    },

    {
        path:'**',
        redirectTo:''
    }
    

];
