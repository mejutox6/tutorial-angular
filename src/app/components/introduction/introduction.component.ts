import { Component, output } from '@angular/core';
import { ScrollToTopComponent } from '../scroll-to-top/scroll-to-top.component';

@Component({
  selector: 'app-introduction',
  standalone: true,
  imports: [ScrollToTopComponent],
  templateUrl: './introduction.component.html',
  styleUrl: './introduction.component.css'
})
export class IntroductionComponent {
  navigateBack = output<void>();
  navigateNext = output<void>();

  onBackClick() {
    this.navigateBack.emit();
  }

  onNextClick() {
    this.navigateNext.emit();
  }
}
