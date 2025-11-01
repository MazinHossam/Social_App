import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';

export const headersInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);

  if (isPlatformBrowser(platformId)) {
    const token = localStorage.getItem('Token');
    if (token) {
      // جرب أولاً بالشكل اللي السيرفر بيقراه في أغلب المشاريع عند RouteMisr
      req = req.clone({
        setHeaders: {
          token: token, // ← جرّب باسم header ده
          // Authorization: `Bearer ${token}` ← لو فشل الأول، جرّب ده تاني
        },
      });
      console.log('✅ Token attached to headers:', req.headers);
    } else {
      console.warn('⚠️ No token found in localStorage');
    }
  }

  return next(req);
};
