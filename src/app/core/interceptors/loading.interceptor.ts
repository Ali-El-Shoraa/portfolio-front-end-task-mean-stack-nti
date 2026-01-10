// // core/interceptors/loading.interceptor.ts
// import { inject, Injectable } from '@angular/core';
// import { HttpInterceptorFn } from '@angular/common/http';
// import { LoadingService } from '../services/loading.service';
// import { finalize } from 'rxjs';

// export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
//   const loadingService = inject(LoadingService);

//   loadingService.show();

//   return next(req).pipe(finalize(() => loadingService.hide()));
// };
