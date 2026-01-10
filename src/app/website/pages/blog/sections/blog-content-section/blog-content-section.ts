// blog-content-section.component.ts
import { Component, inject, computed, effect, signal } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BlogService } from '../../../../../core/services/blog.service';
import { LoadingComponent } from '../../../../shared/loading-component/loading-component';

@Component({
  selector: 'app-blog-content-section',
  standalone: true,
  imports: [CommonModule, RouterModule, LoadingComponent],
  templateUrl: './blog-content-section.html',
  styleUrl: './blog-content-section.css',
})
export class BlogContentSection {
  blogService = inject(BlogService);

  // 1. استهلاك مباشر من الخدمة (ReadOnly)
  blogs = computed(() => this.blogService.blogResponse().data);
  // constructor() {
  //   effect(() => {
  //     console.log('object: ', this.blogService.isLoading());
  //   });
  // }
  categories = computed(() => this.blogService.blogResponse().categories);
  pagination = computed(() => this.blogService.blogResponse().pagination);

  // 2. منطق العرض (Derived Data)
  featuredBlog = computed(() => this.blogs().find((b) => b.isFeatured));
  recentBlogs = computed(() => this.blogs().slice(0, 3));

  // 3. تمرير الأحداث للخدمة
  onPageChange(page: number) {
    this.blogService.updatePage(page);
  }
  onCategoryChange(cat: string) {
    this.blogService.updateCategory(cat);
  }
  onSearch(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.blogService.updateSearch(val);
  }
  allTags = computed(() => Array.from(new Set(this.blogs().flatMap((b) => b.tags))));

  // ✅ Control Signals
  currentPage = signal(1);
  searchQuery = signal('');
  selectedCategory = signal('');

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
}
