import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/services/api.service';

@Component({
  selector: 'app-designs',
  templateUrl: './designs.component.html',
  styleUrls: ['./designs.component.scss']
})
export class DesignsComponent implements OnInit {

  constructor(private apiService: ApiService) { }

  async ngOnInit() {
    const designs = await this.apiService.getAllDesigns();
    console.log(designs);
  }

}
