import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const isExternalApi = req.url.includes('api.frankfurter.dev');

  const modifiedReq = req.clone({
    withCredentials: !isExternalApi, // 👈 only disable for this API
    setHeaders: {
      'Content-Type': 'application/json',
      'x-cache-mode': 'refresh',
    },
  });

  return next(modifiedReq);
};
