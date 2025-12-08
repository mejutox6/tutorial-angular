import { Component, output } from '@angular/core';
import { ScrollToTopComponent } from '../scroll-to-top/scroll-to-top.component';

@Component({
  selector: 'app-utilizacion',
  standalone: true,
  imports: [ScrollToTopComponent],
  templateUrl: './utilizacion.component.html',
  styleUrl: './utilization.component.css'
})
export class UtilizationComponent {
  titulo = 'Hola';
  navigateBack = output<void>();
  navigateNext = output<void>();

  onBackClick() {
    this.navigateBack.emit();
  }

  onNextClick() {
    this.navigateNext.emit();
  }
}
