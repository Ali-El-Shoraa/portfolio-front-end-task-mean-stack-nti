import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { HeaderPages } from '../../shared/header-pages/header-pages';
import { PortfolioService } from '../../../core/services/portfolio.service';

interface Technology {
  name: string;
  icon?: string;
}

interface ProjectDetails {
  _id: string;
  title: string;
  slug: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  client: string;
  category: string;
  duration: string;
  dateDisplay: string;
  status: string;
  technologies: Technology[];
  liveUrl?: string;
  startDate?: string;
  endDate?: string;
}

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderPages],
  templateUrl: './project-details.html',
  styleUrl: './project-details.css',
})
export class ProjectDetailsPage implements OnInit {
  private route = inject(ActivatedRoute);
  private portfolioService = inject(PortfolioService);

  project = signal<ProjectDetails | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  // Computed properties
  hasLiveUrl = computed(() => !!this.project()?.liveUrl);
  technologies = computed(() => this.project()?.technologies || []);

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.loadProject(slug);
    }
  }

  private loadProject(slug: string) {
    this.portfolioService.getProjectDetails(slug).subscribe({
      next: (response) => {
        this.project.set(response.data);
        this.loading.set(false);

        // Dynamic title للـ SEO
        document.title = `${response.data.title} - معرض الأعمال`;
      },
      error: (err) => {
        this.error.set('المشروع غير موجود');
        this.loading.set(false);
        console.error('Project load error:', err);
      },
    });
  }
}
