import { Component, output } from '@angular/core';

@Component({
  selector: 'app-final',
  standalone: true,
  templateUrl: './final.component.html',
  styleUrl: './final.component.css'
})
export class FinalComponent {
  navigateHome = output<void>();

  onHomeClick() {
    this.navigateHome.emit();
  }
}
