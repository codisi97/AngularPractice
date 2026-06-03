import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  Title1: String = 'Alejandro Perez';
   numeros : number[] = [1,2,3,4,5];


   suma(result:number):number{
   let a: number = 15;
   let b: number = 20;
   
   result = a+b;
   return result;
   }

  

}

