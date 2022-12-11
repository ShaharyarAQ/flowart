import { Component, OnInit } from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import { AddComponent } from '../add/add.component';
import { AdminSettingsComponent } from '../admin-settings/admin-settings.component';

@Component({
  selector: 'app-admin-navbar',
  templateUrl: './admin-navbar.component.html',
  styleUrls: ['./admin-navbar.component.scss']
})
export class AdminNavbarComponent implements OnInit {

  constructor(private matDialog: MatDialog) { }

  ngOnInit(): void {}

  onClickSettings(){
    this.matDialog.open(AdminSettingsComponent);

  }

}
