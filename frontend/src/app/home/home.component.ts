import { Component } from '@angular/core';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  
  slide1:string = "assets/pictures/slide 1.jpg";
  slide2:string = "assets/pictures/slide 2.jpg";
  slide3:string = "assets/pictures/slide 3.jpg";
  
  constructor() { }

  ngOnInit(): void {
  }

}
