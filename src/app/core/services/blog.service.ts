// blog.service.ts
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  BehaviorSubject,
  Observable,
  combineLatest,
  switchMap,
  debounceTime,
  distinctUntilChanged,
  map,
  catchError,
  of,
} from 'rxjs';
import { environment } from '../../../environments/environment.development';

export interface BlogArticle {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  imageUrl: string;
  category: string;
  author: string;
  tags: string[];
  isFeatured: boolean;
  createdAt: string;
}

export interface BlogResponse {
  status: boolean;
  data: BlogArticle[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
  };
  categories: { _id: string; count: number }[];
}

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  private http = inject(HttpClient);

  // ✅ BehaviorSubjects للـ State
  private pageSubject = new BehaviorSubject(1);
  private searchSubject = new BehaviorSubject('');
  private categorySubject = new BehaviorSubject('');

  // ✅ Observable مركب للبيانات
  blogs$ = this.pageSubject.pipe(
    switchMap((page) =>
      combineLatest([
        this.pageSubject,
        this.searchSubject.pipe(debounceTime(300), distinctUntilChanged()),
        this.categorySubject,
      ]).pipe(
        switchMap(([page, search, category]) =>
          this.http.get<BlogResponse>(`${environment.apiUrl}/blog`, {
            params: { page, limit: 9, search, category },
          })
        )
      )
    ),
    catchError((err) => {
      console.error('Blog API Error:', err);
      return of({
        status: false,
        data: [],
        pagination: { page: 1, limit: 9, total: 0, pages: 0, hasNext: false },
        categories: [],
      });
    })
  );

  // ✅ Methods لتحديث الـ State
  setPage(page: number) {
    this.pageSubject.next(page);
  }

  setSearch(search: string) {
    this.searchSubject.next(search);
  }

  setCategory(category: string) {
    this.categorySubject.next(category);
  }

  getCategories() {
    return this.http.get<{ status: boolean; data: any[] }>(`${environment.apiUrl}/blog/categories`);
  }
}
