import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      *ngIf="isVisible" 
      class="button" 
      (click)="scrollToTop()"
      aria-label="Volver arriba"
    >
      <svg class="svgIcon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 14l5-5 5 5z"/>
      </svg>
    </button>
  `,
  styles: [`
    .button {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background-color: var(--primary-color);
      border: none;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0px 0px 0px 4px rgba(221, 0, 49, 0.25);
      cursor: pointer;
      transition-duration: 0.3s;
      overflow: hidden;
      position: fixed;
      bottom: 30px;
      right: 30px;
      z-index: 999;
    }

    .svgIcon {
      width: 12px;
      transition-duration: 0.3s;
    }

    .svgIcon path {
      fill: white;
    }

    .button:hover {
      width: 140px;
      border-radius: 50px;
      transition-duration: 0.3s;
      background: var(--gradient);
      align-items: center;
    }

    .button:hover .svgIcon {
      transition-duration: 0.3s;
      transform: translateY(-200%);
    }

    .button::before {
      position: absolute;
      bottom: -20px;
      content: "Volver Arriba";
      color: white;
      font-size: 0px;
    }

    .button:hover::before {
      font-size: 13px;
      opacity: 1;
      bottom: unset;
      transition-duration: 0.3s;
    }

    @media (max-width: 768px) {
      .button {
        width: 45px;
        height: 45px;
        bottom: 20px;
        right: 20px;
      }

      .button:hover {
        width: 130px;
      }

      .button::before {
        font-size: 12px;
      }
    }
  `]
})
export class ScrollToTopComponent {
  isVisible = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isVisible = window.scrollY > 300;
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}
