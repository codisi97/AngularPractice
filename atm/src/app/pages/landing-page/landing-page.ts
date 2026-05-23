import { Component } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  imports: [],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {

  title : string = 'Bienvenido a su cajero automatico';
  nombre : string = '';
  id : number = 0;
}
