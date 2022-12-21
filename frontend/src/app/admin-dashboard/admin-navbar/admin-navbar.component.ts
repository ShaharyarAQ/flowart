import { Component, OnInit } from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { AdminSettingsComponent } from '../admin-settings/admin-settings.component';

@Component({
  selector: 'app-admin-navbar',
  templateUrl: './admin-navbar.component.html',
  styleUrls: ['./admin-navbar.component.scss']
})
export class AdminNavbarComponent implements OnInit {

  username: string = '';

  constructor(private matDialog: MatDialog, private snackBar: MatSnackBar, private router: Router) { }

  ngOnInit(): void {
    this.username = localStorage.getItem("username") || '';
  }

  onClickSettings(){
    this.matDialog.open(AdminSettingsComponent);

  }

  logout() {
    localStorage.clear();
    this.snackBar.open('Logged Out');
    this.router.navigate(['/login']);
  }

}
