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

  URL = 'http://localhost:3000/createUser';

  // onSubmit(form: NgForm){
  //   console.log(form);
  // }

  onSubmit(form: any){
    console.log(form);
    this.http.post(this.URL, form).subscribe((form) => {
      console.log('success');
    });
    this.router.navigate(["login"]);
  }
}
