import { Injectable, inject, signal, computed } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, BehaviorSubject, switchMap } from 'rxjs';
import { SocialMediaAndAddressResponse } from '../models/social-media-and-adress-service.models';

@Injectable({
  providedIn: 'root',
})
export class SocialMediaAndAdressService {
  private http = inject(HttpClient);

  private readonly API_URL = `${environment.apiUrl}/settings`;

  private refreshTrigger$ = new BehaviorSubject<void>(undefined);

  private settingsData = toSignal(
    this.refreshTrigger$.pipe(
      switchMap(() =>
        this.http.get<SocialMediaAndAddressResponse>(this.API_URL).pipe(
          map((response) => response.data),
          catchError((err) => {
            console.error('Error fetching settings:', err);
            return of(null);
          })
        )
      )
    ),
    { initialValue: null }
  );

  readonly settings = computed(() => this.settingsData());
  readonly email = computed(() => this.settingsData()?.email || '');
  readonly phone = computed(() => this.settingsData()?.phone || '');
  readonly address = computed(() => this.settingsData()?.address || '');

  readonly socialMedia = computed(() => this.settingsData()?.socialMedia || []);
  readonly hasSettings = computed(() => !!this.settingsData());

  /**
   * دالة تحديث البيانات يدوياً
   */
  refresh(): void {
    this.refreshTrigger$.next();
  }
}
