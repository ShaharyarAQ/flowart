import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/services/api.service';

@Component({
  selector: 'app-designs',
  templateUrl: './designs.component.html',
  styleUrls: ['./designs.component.scss']
})
export class DesignsComponent implements OnInit {

  allDesigns:Array<any> =[];



  constructor(private apiService: ApiService) { }

  async ngOnInit() {
    const designs: any = await this.apiService.getAllDesigns();
    console.log(designs);
    this.allDesigns = designs;
    
  }

}
