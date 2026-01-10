import { Component, effect, inject } from '@angular/core';
import { AboutSection } from './sections/about-section/about-section';
import { ContactSection } from './sections/contact-section/contact-section';
import { HeroSection } from './sections/hero-section/hero-section';
import { ServicesSection } from './sections/services-section/services-section';
import { PortfolioSection } from './sections/portfolio-section/portfolio-section';
import { ClientsSection } from './sections/clients-section/clients-section';
import { HomePageService } from '../../../core/services/home-page.service';
import { CommonModule } from '@angular/common';
import { LoadingComponent } from '../../shared/loading-component/loading-component';

@Component({
  selector: 'app-home',
  imports: [
    HeroSection,
    AboutSection,
    ServicesSection,
    PortfolioSection,
    ClientsSection,
    ContactSection,
    CommonModule,
    LoadingComponent,
  ],
  templateUrl: './home.html',
  // providers: [HomePageService],
  styleUrl: './home.css',
})
export class Home {
  protected homeService = inject(HomePageService);
  // protected data = this.homeService.hero();

  constructor() {
    effect(() => {
      console.log('🔄 Hero Updated:', this.homeService?.data()?.data?.clients);
    });
  }
}
