import { Component, OnInit } from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import { AddComponent } from '../add/add.component';
import { AdminSettingsComponent } from '../admin-settings/admin-settings.component';
import { RemoveComponent } from '../remove/remove.component';


@Component({
  selector: 'app-admin-navbar',
  templateUrl: './admin-navbar.component.html',
  styleUrls: ['./admin-navbar.component.scss']
})
export class AdminNavbarComponent implements OnInit {
  username:string = '';
  

  constructor(private matDialog: MatDialog) { }

  ngOnInit(): void {
    this.username = localStorage.getItem("username") || '';
  }

  onClickAdd(){
    this.matDialog.open(AddComponent);
  }

  onClickRemove(){
    this.matDialog.open(RemoveComponent);
  }

  onClickSettings(){
    this.matDialog.open(AdminSettingsComponent);

  }

}
