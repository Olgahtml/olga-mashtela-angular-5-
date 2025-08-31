import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { ContainerComponent } from './container/container.component';

@Component({
  selector: 'app-root',
  imports: [ContainerComponent],
  standalone: true,
  template: `
     <div class="wrapper">
       <app-container> </app-container>
     </div>
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
