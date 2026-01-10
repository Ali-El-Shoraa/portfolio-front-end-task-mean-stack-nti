// portfolio.service.ts
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, computed } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { debounceTime, distinctUntilChanged, switchMap, catchError, of, finalize, tap } from 'rxjs';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { PortfolioResponse, ProjectDetails } from '../models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private http = inject(HttpClient);
  private API_URL = `${environment.apiUrl}/portfolio`;

  // --- [1] حالة القائمة (List State) ---
  searchQuery = signal('');
  categoryFilter = signal('');
  statusFilter = signal('');
  currentPage = signal(1);

  // --- [2] حالة التفاصيل (Details State) ---
  private selectedSlug = signal<string | null>(null);
  private detailsLoading = signal(false);
  private detailsError = signal<string | null>(null);
  private isDetailsError = signal<boolean>(false);

  // ✅ Stream القائمة (Reactive)
  private portfolioResponse = toSignal(
    toObservable(this.currentPage).pipe(
      switchMap(() =>
        this.http
          .get<PortfolioResponse>(this.API_URL, {
            params: {
              page: this.currentPage(),
              limit: 9,
              search: this.searchQuery(),
              category: this.categoryFilter(),
              status: this.statusFilter(),
            },
          })
          .pipe(catchError(() => of({ status: false, data: [], pagination: null })))
      )
    ),
    { initialValue: { status: false, data: [], pagination: null } }
  );

  // ✅ Stream التفاصيل (Reactive)
  private project$ = toObservable(this.selectedSlug).pipe(
    switchMap((slug) => {
      if (!slug) return of(null);
      this.detailsLoading.set(true);
      this.detailsError.set(null);
      this.isDetailsError.set(false);

      return this.http.get<{ data: ProjectDetails }>(`${this.API_URL}/details/${slug}`).pipe(
        tap((res) => {
          if (res.data) document.title = `${res.data.title} - معرض الأعمال`;
        }),
        catchError(() => {
          this.isDetailsError.set(true);
          this.detailsError.set('المشروع غير موجود');
          return of(null);
        }),
        finalize(() => this.detailsLoading.set(false))
      );
    })
  );

  // ✅ Signals النهائية للـ Template
  portfolioData = computed(() => this.portfolioResponse()?.data || []);
  pagination = computed(() => this.portfolioResponse()?.pagination);

  // تفاصيل المشروع
  project = toSignal(this.project$, { initialValue: null });
  hasLiveUrl = computed(() => this.project()!.data.liveUrl || {});
  isDetailsLoading = computed(() => this.detailsLoading());
  technologies = computed(() => this.project()!.data.technologies);
  hasError = computed(() => this.isDetailsError());
  errorMessage = computed(() => this.detailsError());

  // ✅ أفعال التحكم (Actions)
  loadProject(slug: string) {
    this.selectedSlug.set(slug);
  }

  // private http = inject(HttpClient);
  // private API_URL = `${environment.apiUrl}/portfolio`;

  // // ✅ Control Signals (كلها في Service)
  // searchQuery = signal('');
  // categoryFilter = signal('');
  // statusFilter = signal('');
  // currentPage = signal(1);

  // ✅ Reactive API Call (تلقائي مع كل تغيير)
  // private portfolioResponse = toSignal(
  //   // Combine all filters
  //   toObservable(this.currentPage).pipe(
  //     switchMap(() =>
  //       this.http
  //         .get<PortfolioResponse>(this.API_URL, {
  //           params: {
  //             page: this.currentPage(),
  //             limit: 9,
  //             search: this.searchQuery(),
  //             category: this.categoryFilter(),
  //             status: this.statusFilter(),
  //           },
  //         })
  //         .pipe(
  //           catchError(() =>
  //             of({
  //               status: false,
  //               data: [],
  //               pagination: { page: 1, limit: 9, total: 0, pages: 0, hasNext: false },
  //             })
  //           )
  //         )
  //     )
  //   ),
  //   {
  //     initialValue: {
  //       status: false,
  //       data: [],
  //       pagination: { page: 1, limit: 9, total: 0, pages: 0, hasNext: false },
  //     },
  //   }
  // );

  // // ✅ Computed Signals جاهزة للـ Template
  // portfolioData = computed(() => this.portfolioResponse()?.data || []);
  // pagination = computed(() => this.portfolioResponse()?.pagination || null);
  isLoading = computed(() => !this.portfolioResponse()?.status);
  hasFilters = computed(
    () => !!this.searchQuery() || !!this.categoryFilter() || !!this.statusFilter()
  );

  // ✅ Public Control Methods
  setPage(page: number) {
    this.currentPage.set(page);
  }

  setSearch(search: string) {
    this.searchQuery.set(search);
    this.currentPage.set(1);
  }

  setCategory(category: string) {
    this.categoryFilter.set(category);
    this.currentPage.set(1);
  }

  setStatus(status: string) {
    this.statusFilter.set(status);
    this.currentPage.set(1);
  }

  clearFilters() {
    this.searchQuery.set('');
    this.categoryFilter.set('');
    this.statusFilter.set('');
    this.currentPage.set(1);
  }

  // ✅ Project Details (كما هو)
  // loadProject(slug: string) {
  //   // this.selectedSlug.set(slug);
  // }
  // project = toSignal(this.project$, { initialValue: null });
  // isLoading = computed(() => this.loading());
  // errorMessage = computed(() => this.error());

  // دالة جلب القائمة (بقيت كما هي مع تحسين بسيط)
  getPortfolio(params: any = {}) {
    // return this.http.get<any>(this.API_URL, { params });
  }
}
