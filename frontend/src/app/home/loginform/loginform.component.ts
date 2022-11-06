import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NgForm} from '@angular/forms';

@Component({
  selector: 'app-loginform',
  templateUrl: './loginform.component.html',
  styleUrls: ['./loginform.component.scss']
})
export class LoginformComponent implements OnInit {

  constructor(private http:HttpClient, private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(form: any){
    // this.router.navigate(["dashboard"]);
    console.log(form.value);
    this.http.post('http://localhost:3000/loginUser', form.value).subscribe(res => {
      console.log('Response from login request', res);
    })
  }
}
