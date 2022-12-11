import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/services/api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { AddComponent } from './add/add.component';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {

  allUsers: Array<any> = [];


  constructor(
    private http: HttpClient,
    private apiService: ApiService,
    private matDialog: MatDialog,
    private snackBar: MatSnackBar) { }

  ngOnInit(): void {
    this.getAllUsers();
  }


  async getAllUsers() {
    const designs: any = await this.apiService.getAllUsers();
    this.allUsers = designs;
  }

  createNewUser(){
    this.matDialog.open(AddComponent);
  }

//   deleteDesign(){
//     this.http.post('http://localhost:3000/deleteUser', form.value).subscribe((res: any) => {
//       console.log(res);
//   }
// }
}
