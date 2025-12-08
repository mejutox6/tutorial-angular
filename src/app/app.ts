import { Component, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { IntroductionComponent } from './components/introduction/introduction.component';
import { InstallationComponent } from './components/installation/installation.component';
import { HolaMundoComponent } from './components/hola-mundo/hola-mundo.component';
import { UtilizationComponent } from './components/utilization/utilization.component';
import { FinalComponent } from './components/final/final.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WelcomeComponent, IntroductionComponent, InstallationComponent, HolaMundoComponent, UtilizationComponent, FinalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tutorial-angular');
  currentPage = signal<'welcome' | 'introduction' | 'installation' | 'hola' | 'utilizacion' | 'final'>('welcome');

  constructor(private router: Router) {}

  private scrollToTop() {
    window.scrollTo(0, 0);
  }

  goToIntroduction() {
    this.currentPage.set('introduction');
    this.scrollToTop();
  }

  goToWelcome() {
    this.currentPage.set('welcome');
    this.scrollToTop();
  }

  goToInstallation() {
    this.currentPage.set('installation');
    this.scrollToTop();
  }

  goToHola() {
    this.currentPage.set('hola');
    this.scrollToTop();
  }

  goToUtilizacion() {
    this.currentPage.set('utilizacion');
    this.scrollToTop();
  }

  goToFinal() {
    this.currentPage.set('final');
    this.scrollToTop();
  }
}