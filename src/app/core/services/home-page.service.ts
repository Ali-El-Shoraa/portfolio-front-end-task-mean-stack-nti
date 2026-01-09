// services/home-page.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap, catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';
import { HomePageResponse } from '../models/home-page.models';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class HomePageService {
  private readonly API_URL = `${environment.apiUrl}/home-page`;

  private loading = signal<boolean>(false);
  private error = signal<string | null>(null);

  // ابدأ القيمة بـ 1 لكي يتم التحميل تلقائياً عند تشغيل التطبيق
  private refreshTrigger = signal(1);

  // الـ data ستراقب الـ refreshTrigger وتعمل تلقائياً بفضل switchMap
  readonly data = toSignal(
    toObservable(this.refreshTrigger).pipe(
      switchMap(() => {
        this.loading.set(true);
        this.error.set(null);
        return this.http.get<HomePageResponse>(this.API_URL).pipe(
          catchError((err) => {
            console.error('API Error:', err);
            this.error.set('فشل في تحميل البيانات');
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

  constructor(private http: HttpClient) {
    // ❌ تم حذف الـ effect من هنا لمنع الـ Loop
  }

  // هذه الدالة الآن فقط تزيد العداد، والـ switchMap سيتكفل بالباقي
  refresh() {
    this.refreshTrigger.update((n) => n + 1);
  }
}

// // services/home-page.service.ts - النسخة المُبسّطة والفعّالة
// import { Injectable, signal, computed } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { catchError, finalize } from 'rxjs/operators';
// import { of } from 'rxjs';

// @Injectable({
//   providedIn: 'root',
// })
// export class HomePageService {
//   private readonly API_URL = 'http://localhost:3000/api/home-page';

//   // ✅ Signals بسيطة
//   private dataSignal = signal<HomePageData | null>(null);
//   private loadingSignal = signal<boolean>(false);
//   private errorSignal = signal<string | null>(null);

//   // ✅ Public readonly getters
//   readonly data = computed(() => this.dataSignal());
//   readonly isLoading = computed(() => this.loadingSignal());
//   readonly hasError = computed(() => !!this.errorSignal());
//   readonly error = computed(() => this.errorSignal());

//   // ✅ Computed للأقسام المباشرة
//   readonly hero = computed(() => this.data()?.hero);
//   readonly services = computed(() => this.data()?.services);
//   readonly portfolio = computed(() => this.data()?.portfolio);
//   readonly about = computed(() => this.data()?.about);

//   constructor(private http: HttpClient) {
//     // ✅ تحميل تلقائي عند إنشاء الـ Service
//     this.loadData();
//   }

//   /** جلب البيانات (الدالة الرئيسية) */
//   loadData() {
//     console.log('🔄 Loading data...'); // Debug

//     this.loadingSignal.set(true);
//     this.errorSignal.set(null);

//     this.http
//       .get<HomePageResponse>(this.API_URL)
//       .pipe(
//         catchError((err) => {
//           console.error('❌ API Error:', err);
//           this.errorSignal.set('فشل في الاتصال بالخادم');
//           return of(null);
//         }),
//         finalize(() => {
//           console.log('✅ Loading finished');
//           this.loadingSignal.set(false);
//         })
//       )
//       .subscribe({
//         next: (response) => {
//           console.log('✅ API Response:', response);
//           if (response?.status === true) {
//             this.dataSignal.set(response.data);
//           } else {
//             this.errorSignal.set('بيانات غير صالحة');
//           }
//         },
//       });
//   }

//   /** تحديث يدوي */
//   refresh() {
//     this.loadData();
//   }
// }
