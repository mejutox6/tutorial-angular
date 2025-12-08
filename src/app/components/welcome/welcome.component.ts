import { Component, output } from '@angular/core';

@Component({
  selector: 'app-welcome',
  standalone: true,
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css'
})
export class WelcomeComponent {
  navigateToIntroduction = output<void>();

  onStartClick() {
    this.navigateToIntroduction.emit();
  }
}
