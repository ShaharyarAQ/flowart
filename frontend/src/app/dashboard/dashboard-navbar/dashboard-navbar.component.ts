import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-navbar',
  templateUrl: './dashboard-navbar.component.html',
  styleUrls: ['./dashboard-navbar.component.scss']
})
export class DashboardNavbarComponent implements OnInit {

  username: string = '';
  constructor(private snackBar: MatSnackBar, private router: Router) { }

  ngOnInit(): void {
    this.username = localStorage.getItem("username") || '';
  }

  signout() {
    localStorage.clear();
    this.snackBar.open('Logged out successfully');
    this.router.navigate(['/login']);
  }

}
