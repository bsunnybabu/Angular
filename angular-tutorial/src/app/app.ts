import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { SignInComponent } from './signin/signin';

@Component({
  selector: 'app-root',
 // imports: [RouterOutlet],
 imports: [Login,SignInComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   name = "Angular tutorial"
   username = true;
   isAdmin = true;
   count = 5;
   price = 199.93;
   isLogin = true;

   title = signal("Angular Tutorial Signal");

   getUser(){
    return "Sunny Babu";
   }
}
