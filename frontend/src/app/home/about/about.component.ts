import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  alloneplace:string = "assets/pictures/alloneplace.jpg";
  dragdrop:string = "assets/pictures/dragdrop.jpg";
  portable:string = "assets/pictures/Password.jpg";
  Password:string = "assets/pictures/portable.jpg";

  constructor() { }
}
