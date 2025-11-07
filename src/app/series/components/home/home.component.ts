import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { SeriesService } from '../../services/series.service';
import { Series } from '../../interfaces/series.dto';
import { tap } from 'rxjs';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {

  private serviceSerie=inject(SeriesService)
   series=signal<Series[]>([]);


  ngOnInit(): void {
    this.getSeries()
   }


  getSeries(){
    this.serviceSerie.getSeries().pipe(
      tap((response )=> this.series.set(response))
    ).subscribe()
  }



}
