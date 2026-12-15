import { Component } from '@angular/core';
import { HomeCard } from '../home-card/home-card';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-error-page',
  imports: [RouterLink],
  templateUrl: './error-page.html',
  styleUrl: './error-page.css',
})
export class ErrorPage {

}
