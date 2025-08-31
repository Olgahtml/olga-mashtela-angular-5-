import { Component, OnInit } from '@angular/core';
import { NavComponent } from '../nav/nav.component';
import { HeaderComponent } from '../header/header.component';
import { PlantComponent } from '../plant/plant.component';
@Component({
  selector: 'app-container',
  imports: [NavComponent, HeaderComponent, PlantComponent],
  standalone: true,
  templateUrl: `./container.component.html`,
  styleUrls: ['./container.component.css'],
})
export class ContainerComponent implements OnInit {
  constructor() {}
  ngOnInit() {}
  title: string = 'שושן צחור - משתלה';
  getSubtitle(): string {
    return 'המשתלה שלכם בצפון';
  }
}
