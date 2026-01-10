import { Component, inject, signal, computed, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { HeaderPages } from '../../shared/header-pages/header-pages';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { LoadingComponent } from '../../shared/loading-component/loading-component';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderPages, LoadingComponent],
  templateUrl: './project-details.html',
  styleUrl: './project-details.css',
})
export class ProjectDetailsPage {
  private route = inject(ActivatedRoute);
  portfolioService = inject(PortfolioService);

  // ✅ Effect يقرأ route تلقائياً
  constructor() {
    effect(() => {
      const slug = this.route.snapshot.paramMap.get('slug');
      if (slug) this.portfolioService.loadProject(slug);
    });
  }
  // private route = inject(ActivatedRoute);
  // public portfolioService = inject(PortfolioService);

  // // Computed بسيطة للوصول السريع
  // project = computed(() => this.portfolioService.project()?.data || null);
  // hasLiveUrl = computed(() => !!this.project()?.liveUrl);
  // technologies = computed(() => this.project()?.technologies || []);

  // ngOnInit() {
  //   this.route.paramMap.subscribe((params) => {
  //     const slug = params.get('slug');
  //     if (slug) {
  //       this.portfolioService.loadProject(slug);
  //     }
  //   });
  // }
}
