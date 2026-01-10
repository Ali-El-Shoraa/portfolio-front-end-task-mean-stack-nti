// // core/services/loading.service.ts
// import { Injectable, signal } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';

// @Injectable({ providedIn: 'root' })
// export class LoadingService {
//   private loadingCount = 0;
//   isLoading = signal(false);

//   show() {
//     this.loadingCount++;
//     this.isLoading.set(true);
//   }

//   hide() {
//     this.loadingCount--;
//     if (this.loadingCount <= 0) {
//       this.loadingCount = 0;
//       this.isLoading.set(false);
//     }
//   }
// }
