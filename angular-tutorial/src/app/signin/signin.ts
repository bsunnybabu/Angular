import { Component } from "@angular/core";

@Component({
    selector: 'app-signin',
    template: `<h1>Sign In</h1>`,
    styles: [`
         h1{
         color: blue;
         }
        `]

})
export class SignInComponent{

    title = 'Sign in Page';

}