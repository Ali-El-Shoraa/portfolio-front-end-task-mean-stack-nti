import { Component, effect, input } from '@angular/core';
import { IPortfolioSection } from '../../../../../core/models/home-page.models';
import { HeaderSectionsHomePage } from '../../../../shared/header-sections-home-page/header-sections-home-page';

@Component({
  selector: 'app-portfolio-section',
  imports: [HeaderSectionsHomePage],
  templateUrl: './portfolio-section.html',
  styleUrl: './portfolio-section.css',
})
export class PortfolioSection {
  portfolio = input<IPortfolioSection | null>();
}
