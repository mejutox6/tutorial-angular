import { Component, output } from '@angular/core';
import { ScrollToTopComponent } from '../scroll-to-top/scroll-to-top.component';

@Component({
  selector: 'app-installation',
  standalone: true,
  imports: [ScrollToTopComponent],
  templateUrl: './installation.component.html',
  styleUrl: './installation.component.css'
})
export class InstallationComponent {
  navigateBack = output<void>();
  navigateNext = output<void>();

  onBackClick() {
    this.navigateBack.emit();
  }

  onNextClick() {
    this.navigateNext.emit();
  }
}
