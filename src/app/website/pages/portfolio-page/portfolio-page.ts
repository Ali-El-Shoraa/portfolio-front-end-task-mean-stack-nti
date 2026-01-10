import { CommonModule } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeaderSectionsHomePage } from '../../shared/header-sections-home-page/header-sections-home-page';
import { Pagination } from '../../shared/pagination/pagination';
import { PortfolioService } from '../../../core/services/portfolio.service';

interface PortfolioItem {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  image: string;
  status: string;
  duration?: string;
  category?: string;
}

@Component({
  selector: 'app-portfolio-page',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderSectionsHomePage, Pagination],
  templateUrl: './portfolio-page.html',
  styleUrl: './portfolio-page.css',
})
export class PortfolioPage {
  portfolioService = inject(PortfolioService);
}
