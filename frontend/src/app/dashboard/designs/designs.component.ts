import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ApiService } from 'src/services/api.service';
import { defaultDiagram } from '../../dashboard/drawingboard/xml/diagram'

@Component({
  selector: 'app-designs',
  templateUrl: './designs.component.html',
  styleUrls: ['./designs.component.scss']
})
export class DesignsComponent implements OnInit {

  allDesigns: Array<any> = [];
  constructor(
    private apiService: ApiService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) { }

  async ngOnInit() {
    this.getAllDesigns();
  }

  async getAllDesigns() {
    const designs: any = await this.apiService.getAllDesigns();
    this.allDesigns = designs;
  }

  async newDesign() {
    const design: any = await this.apiService.saveDesign({
      xml: defaultDiagram,
      name: `design_${new Date().toLocaleString()}`,
    });
    if(design){
      this.snackBar.open("Design created successfully")
      this.router.navigate(
        ['/dashboard'],
        { queryParams: { designId: design._id } }
      );
    } else {
      this.snackBar.open("Unable to create design");
    }
  }

  async openDesign(designId: String) {
    this.router.navigate(
      ['/dashboard'],
      { queryParams: { designId } }
    );
  }

  async deleteDesign(designId: String) {
    await this.apiService.deleteDesign({ designId });
    this.getAllDesigns();
    this.snackBar.open("Design deleted successfully.");
  }

}
