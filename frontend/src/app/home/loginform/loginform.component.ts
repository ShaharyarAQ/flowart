import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, } from '@angular/common/http';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-loginform',
  templateUrl: './loginform.component.html',
  styleUrls: ['./loginform.component.scss']
})
export class LoginformComponent implements OnInit {



  constructor(private http: HttpClient, private router: Router, private snackBar: MatSnackBar) { }

  ngOnInit(): void {
  }

  async onSubmit(form: any) {
    console.log(form.value);
    if (form.value.username === 'admin') {
      if (form.value.password === 'admin123') {
        localStorage.setItem("username", 'Admin');
        localStorage.setItem("userID", '6389185390b9217ebb22114e');
        this.snackBar.open('Logged In Successfully', '',
          {
            duration: 1500
          });
        this.router.navigate(['/admin']);
      }
      else {
        this.snackBar.open('Wrong Password', '',
          {
            duration: 1500
          });
      }
    }
    else {
      const response: any = await this.http.post('http://localhost:3000/loginUser', form.value).toPromise();
      console.log(response);
      if (response.token) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("username", response.username);
        localStorage.setItem("userID", response.userID);
        this.snackBar.open('Logged In Successfully', '',
          {
            duration: 1500
          });
        this.router.navigate(['/dashboard']);
      } else {
        localStorage.clear();
        console.log("Wrong")
      }
    }
  }
}
