import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  private http = inject(HttpClient);
  private readonly API_URL = `${environment.apiUrl}/portfolio`;

  getPortfolio(params: any = {}) {
    return this.http.get<any>(this.API_URL, { params }).pipe(
      map((response) => ({
        data: response.data || [],
        pagination: response.pagination || null,
      }))
    );
  }

  // أضف هذا في PortfolioService
  getProjectDetails(slug: string) {
    return this.http.get<any>(`${this.API_URL}/details/${slug}`).pipe(
      map((response) => ({
        data: response.data || null,
      }))
    );
  }
}
