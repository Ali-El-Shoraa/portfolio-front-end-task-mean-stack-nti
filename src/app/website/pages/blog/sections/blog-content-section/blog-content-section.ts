// blog-content-section.component.ts
import { Component, inject, computed, effect, signal } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { RouterModule } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { BlogService } from '../../../../../core/services/blog.service';

@Component({
  selector: 'app-blog-content-section',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-content-section.html',
  styleUrl: './blog-content-section.css',
})
export class BlogContentSection {
  private blogService = inject(BlogService);

  // ✅ تحويل RxJS Observable إلى Signals بـ toSignal
  blogResponse = toSignal(this.blogService.blogs$, {
    initialValue: {
      status: false,
      data: [],
      pagination: { page: 1, limit: 9, total: 0, pages: 0, hasNext: false },
      categories: [],
    },
  });

  // ✅ Computed Signals
  blogs = computed(() => this.blogResponse()?.data || []);
  categories = computed(() => this.blogResponse()?.categories || []);
  pagination = computed(() => this.blogResponse()?.pagination || null);
  loading = computed(() => !this.blogResponse()?.status);

  // ✅ Derived Signals
  featuredBlog = computed(() => this.blogs()?.find((b) => b.isFeatured));
  recentBlogs = computed(() => this.blogs()?.slice(0, 3));
  allTags = computed(() => Array.from(new Set(this.blogs().flatMap((b) => b.tags))));

  // ✅ Control Signals
  currentPage = signal(1);
  searchQuery = signal('');
  selectedCategory = signal('');

  constructor() {
    // ✅ Effect للـ sync بين Signals والـ Service
    effect(() => {
      const page = this.currentPage();
      const search = this.searchQuery();
      const category = this.selectedCategory();

      this.blogService.setPage(page);
      this.blogService.setSearch(search);
      this.blogService.setCategory(category);
    });
  }

  // ✅ Helper Methods
  formatCategory(category: string): string {
    return category?.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || '';
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  getVisiblePages(pagination: any): number[] {
    const pages = pagination?.pages || 0;
    const current = pagination?.page || 1;

    if (pages <= 5) return Array.from({ length: pages }, (_, i) => i + 1);

    const start = Math.max(1, current - 2);
    const end = Math.min(pages, current + 2);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

  // ✅ Event Handlers
  onPageChange(page: number) {
    this.currentPage.set(page);
  }

  onSearch(event: Event) {
    this.searchQuery.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1);
  }

  onCategoryChange(category: string) {
    this.selectedCategory.set(category);
    this.currentPage.set(1);
  }
}
