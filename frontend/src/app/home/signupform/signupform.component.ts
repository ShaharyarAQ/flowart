import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { NgForm} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signupform',
  templateUrl: './signupform.component.html',
  styleUrls: ['./signupform.component.scss']
})
export class SignupformComponent {

  constructor(private http:HttpClient, private router: Router){}

  // URL = 'http://localhost:3000/createUser';


  onSubmit(form: any){
    console.log(form);
    this.http.post('http://localhost:3000/createUser', form.value).subscribe((form: any) => {
      console.log(form);
    });
    this.router.navigate(["login"]);
  }
}
