import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-plant',
  standalone: true,
  imports: [FormsModule],
  templateUrl: `./plant.component.html`,
  styleUrls: ['./plant.component.css'],
})
export class PlantComponent implements OnInit {
  constructor() {}
  ngOnInit() {}

  plantName: string = '';
  plantPrice: number | null = null;
  plantQuantity: number | null = null;
  total: number | null = null;

  calculateTotal() {
    if (this.plantPrice !== null && this.plantQuantity !== null) {
      this.total = this.plantPrice * this.plantQuantity;
    } else {
      this.total = 0;
    }
  }

  clearFields() {
    this.plantName = '';
    this.plantPrice = null;
    this.plantQuantity = null;
    this.total = 0;
  }
}
