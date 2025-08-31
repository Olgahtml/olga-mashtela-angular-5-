import { Component, OnInit } from '@angular/core';
@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: `./header.component.html`,
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  constructor() {}
  ngOnInit() {}

  title: string = "שושן צחור- משתלה";
  imageHeight: number = 250;
  imageWidth: number = 320;
  
  getSubTitle(): string {
    return 'המשתלה שלכם בצפון';
  }
}
