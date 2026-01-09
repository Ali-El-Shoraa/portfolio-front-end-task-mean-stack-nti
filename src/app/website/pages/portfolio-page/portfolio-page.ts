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
  private portfolioService = inject(PortfolioService);

  // Signals عادية
  searchQuery = signal('');
  categoryFilter = signal('');
  statusFilter = signal('');
  currentPage = signal(1);

  portfolioData = signal<PortfolioItem[]>([]);
  pagination = signal<any>(null);

  constructor() {
    effect(() => {
      this.loadPortfolio();
    });
  }

  loadPortfolio() {
    this.portfolioService
      .getPortfolio({
        page: this.currentPage(),
        limit: 9,
        search: this.searchQuery(),
        category: this.categoryFilter(),
        status: this.statusFilter(),
      })
      .subscribe((response) => {
        this.portfolioData.set(response.data);
        this.pagination.set(response.pagination);
      });
  }

  onPageChange(page: number) {
    this.currentPage.set(page);
  }

  // ✅ Event Handlers
  onSearchChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
    this.currentPage.set(1);
  }

  onCategoryChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.categoryFilter.set(target.value);
    this.currentPage.set(1);
  }

  onStatusChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.statusFilter.set(target.value);
    this.currentPage.set(1);
  }
}
