// services/home-page.service.ts
import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap, catchError, finalize, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { HomePageResponse } from '../models/home-page.models';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class HomePageService {
  private http = inject(HttpClient);

  private readonly API_URL = `${environment.apiUrl}/home-page`;

  private loading = signal<boolean>(false);
  private error = signal<string | null>(null);
  private errorMsg = signal<string | null>(null); // Signal لتخزين الرسالة

  // ابدأ القيمة بـ 1 لكي يتم التحميل تلقائياً عند تشغيل التطبيق
  private refreshTrigger = signal(1);

  // الـ data ستراقب الـ refreshTrigger وتعمل تلقائياً بفضل switchMap
  readonly data = toSignal(
    toObservable(this.refreshTrigger).pipe(
      tap(() => {
        this.loading.set(true);
        this.error.set(null);
        this.errorMsg.set(null);
      }),
      switchMap(() => {
        this.loading.set(true);
        this.error.set(null);
        return this.http.get<HomePageResponse>(this.API_URL).pipe(
          catchError((err) => {
            console.error('API Error:', err);
            this.errorMsg.set('فشل في تحميل البيانات');
            return of(null);
          }),
          finalize(() => this.loading.set(false))
        );
      })
    ),
    { initialValue: null as HomePageResponse | null }
  );

  readonly isLoading = computed(() => this.loading());
  readonly hasError = computed(() => this.error() !== null);
  readonly hero = computed(() => this.data()?.data?.hero);
  readonly about = computed(() => this.data()?.data?.about);
  readonly services = computed(() => this.data()?.data?.services);
  readonly portfolio = computed(() => this.data()?.data?.portfolio);
  readonly clients = computed(() => this.data()?.data?.clients);
  readonly errorMessage = computed(() => this.errorMsg());

  // constructor(private http: HttpClient) {
  //   // ❌ تم حذف الـ effect من هنا لمنع الـ Loop
  // }

  // هذه الدالة الآن فقط تزيد العداد، والـ switchMap سيتكفل بالباقي
  refresh() {
    this.refreshTrigger.update((n) => n + 1);
  }
}
