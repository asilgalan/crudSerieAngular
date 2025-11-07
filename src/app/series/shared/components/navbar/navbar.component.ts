import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { SeriesService } from '../../../services/series.service';
import { Series } from '../../../interfaces/series.dto';
import { tap } from 'rxjs';


@Component({
  selector: 'app-navbar',
  imports: [RouterOutlet, RouterLinkWithHref],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent implements OnInit {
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
