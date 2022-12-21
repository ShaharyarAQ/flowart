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
    this.matDialog.open(AddComponent).afterClosed().subscribe((data)=>{
      if(data){
      this.snackBar.open("User Created");
      this.getAllUsers();
      console.log(data);
      }
    });
  }

  async deleteUser(userId: String) {
    await this.apiService.deleteUser({ userId });
    this.getAllUsers();
    this.snackBar.open("User deleted successfully");
  }


}
