import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-car-system',
  imports: [RouterLink],
  standalone: true,
  templateUrl: './car-system.html',
  styleUrl: './car-system.scss',
})
export class CarSystem {
   scrollTo(id: string): void {

    const element = document.getElementById(id);

    if (element) {

      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    }

  }
}
