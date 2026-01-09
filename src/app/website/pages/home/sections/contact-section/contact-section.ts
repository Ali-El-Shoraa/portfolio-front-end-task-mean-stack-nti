import { Component, effect, inject } from '@angular/core';
import { SocialMediaAndAdressService } from '../../../../../core/services/social-media-and-adress.service';
import { HeaderSectionsHomePage } from '../../../../shared/header-sections-home-page/header-sections-home-page';

@Component({
  selector: 'app-contact-section',
  imports: [HeaderSectionsHomePage],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.css',
})
export class ContactSection {
  protected data = inject(SocialMediaAndAdressService);
  // protected data = this.homeService.hero();

  constructor() {
    effect(() => {
      console.log('🔄 data Updated:', this.data.settings());
    });
  }
}
