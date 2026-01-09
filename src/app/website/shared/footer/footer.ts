import { Component, effect, inject } from '@angular/core';
import { SocialMediaAndAdressService } from '../../../core/services/social-media-and-adress.service';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected SocialMediaData = inject(SocialMediaAndAdressService);

  currentYear = new Date().getFullYear();

  constructor() {
    effect(() => {
      console.log('Social Media Data:', this.SocialMediaData.socialMedia());
    });
  }
}
