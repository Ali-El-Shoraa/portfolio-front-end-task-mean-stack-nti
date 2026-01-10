// blog.service.ts
import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { switchMap, catchError, of, tap, finalize } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { BlogResponse } from '../models/blog.models';

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  private http = inject(HttpClient);
  private loading = signal<boolean>(false);
  private error = signal<string | null>(null);
  private errorMsg = signal<string | null>(null); // Signal لتخزين الرسالة

  currentPage = signal(1);
  searchQuery = signal('');
  selectedCategory = signal('');
  // isLoading = signal(false);
  // error = signal<string | null>(null);

  // نستخدم toObservable فقط على الزناد (trigger) الرئيسي
  // ونقرأ قيم الـ Signals الأخرى مباشرة داخل الـ switchMap
  private blogs$ = toObservable(this.currentPage).pipe(
    tap(() => {
      this.loading.set(true);
      this.error.set(null);
      this.errorMsg.set(null);
    }),
    switchMap(() => {
      const params = {
        page: this.currentPage(),
        search: this.searchQuery(),
        category: this.selectedCategory(),
        limit: 9,
      };

      // نضع الـ Pipe هنا على طلب الـ HTTP مباشرة
      return this.http.get<BlogResponse>(`${environment.apiUrl}/blog`, { params }).pipe(
        tap(() => this.loading.set(false)), // إغلاق عند النجاح
        catchError((err) => {
          console.error('API Error:', err);
          this.error.set('error'); // لكي تعمل hasError()
          this.errorMsg.set('فشل في تحميل البيانات. يرجى التحقق من الاتصال بالإنترنت.');
          this.loading.set(false); // إغلاق عند الخطأ
          return of(this.emptyResponse);
        })
      );
    })
    // أزلنا finalize من هنا لأنها لن تعمل مع switchMap مستمر
  );

  blogResponse = toSignal(this.blogs$, { initialValue: this.emptyResponse });

  readonly isLoading = computed(() => this.loading());
  readonly hasError = computed(() => this.error() !== null);
  readonly errorMessage = computed(() => this.errorMsg());

  // لضمان استجابة البحث عند الكتابة (لأننا أزلنا debounceTime من التدفق بالأعلى)
  // يمكننا إضافة debounce بسيط في دالة التحديث نفسها أو إعادة الهيكلة كالتالي:

  // دالة مساعدة للرد الفارغ
  private get emptyResponse(): BlogResponse {
    return {
      status: false,
      data: [],
      categories: [],
      pagination: { page: 1, limit: 9, total: 0, pages: 0, hasNext: false },
    };
  }

  updatePage(page: number) {
    this.currentPage.set(page);
  }

  updateSearch(q: string) {
    this.searchQuery.set(q);
    this.currentPage.set(1);
    // ملاحظة: بما أن currentPage تغيرت، سيتم إطلاق الـ switchMap تلقائياً
  }

  updateCategory(c: string) {
    this.selectedCategory.set(c);
    this.currentPage.set(1);
  }
}
