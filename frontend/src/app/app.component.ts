import { Component, OnInit } from '@angular/core';

import { RouteService } from './services/routes.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  constructor(private routeService: RouteService) {}

  async ngOnInit() {
  //  await this.routeService.testApi().subscribe((data) => console.log(data));
  }

}
 