import { Component, ElementRef, ViewChild } from '@angular/core';
import { Draggable } from  '@syncfusion/ej2-base';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent  {

  @ViewChild('eclipse',{static: true})element!:ElementRef;

    ngAfterViewInit() {
        let eclipse:Draggable =
        new Draggable(this.element.nativeElement,{clone: false});
    }
}

