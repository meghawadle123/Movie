import { Component, OnInit } from '@angular/core';
import { Imovies } from '../../models/movie';
import { movieArray } from '../../consts/movie';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {
 movieArr:Array<Imovies>=[];
  constructor() { }

  ngOnInit(): void {
    this.movieArr=movieArray
  }

}
