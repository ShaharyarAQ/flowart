import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard-navbar',
  templateUrl: './dashboard-navbar.component.html',
  styleUrls: ['./dashboard-navbar.component.scss']
})
export class DashboardNavbarComponent implements OnInit {

  username:string = '';
  constructor() { }

  ngOnInit(): void {
    this.username = localStorage.getItem("username") || '';
  }

}
