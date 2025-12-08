import { Component, Output, EventEmitter } from '@angular/core';
import { ScrollToTopComponent } from '../scroll-to-top/scroll-to-top.component';

@Component({
  selector: 'app-conclusion',
  standalone: true,
  imports: [ScrollToTopComponent],
  templateUrl: './conclusion.component.html',
  styleUrls: ['./conclusion.component.css']
})
export class ConclusionComponent {
  @Output() navigateBack = new EventEmitter<void>();
  @Output() navigateNext = new EventEmitter<void>();

  onBackClick() {
    this.navigateBack.emit();
  }

  onNextClick() {
    this.navigateNext.emit();
  }

}
