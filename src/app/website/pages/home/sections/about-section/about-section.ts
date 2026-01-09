import { Component, effect, input } from '@angular/core';
import { About } from '../../../../../core/models/home-page.models';
import { HeaderSectionsHomePage } from '../../../../shared/header-sections-home-page/header-sections-home-page';

@Component({
  selector: 'app-about-section',
  imports: [HeaderSectionsHomePage],
  templateUrl: './about-section.html',
  styleUrl: './about-section.css',
})
export class AboutSection {
  about = input<About | null>();
}
