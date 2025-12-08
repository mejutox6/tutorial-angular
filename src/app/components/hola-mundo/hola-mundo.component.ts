import { Component, Output, EventEmitter } from '@angular/core';
import { ScrollToTopComponent } from '../scroll-to-top/scroll-to-top.component';

@Component({
  selector: 'app-hola-mundo',
  standalone: true,
  imports: [ScrollToTopComponent],
  templateUrl: './hola-mundo.component.html',
  styleUrls: ['./hola-mundo.component.css']
})
export class HolaMundoComponent {
  @Output() navigateBack = new EventEmitter<void>();
  @Output() navigateNext = new EventEmitter<void>();

  onBackClick() {
    this.navigateBack.emit();
  }

  onNextClick() {
    this.navigateNext.emit();
  }
}
