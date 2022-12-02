import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {

  adminID = '';
  allUsers:Array<any> = [];

  constructor(private http: HttpClient, private snackBar: MatSnackBar) { }

  ngOnInit(): void {

    this.adminID = localStorage.getItem("userID") || '';

    // this.http.get('http://localhost:3000/getUsers', {
    //   headers: {
    //     "userID": this.adminID
    //   }
    // }).subscribe((form: any) => {
    //   console.log(form);
    // });

    this.http.get('http://localhost:3000/getUsers').subscribe((users:any) => {
      console.log(users);
      this.allUsers = users;
    });
  }

}
