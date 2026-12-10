
import { HttpInterceptorFn } from "@angular/common/http";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    if (req.url.includes('cloudinary.com')) {
        return next(req)
    }

    return next(req.clone({ withCredentials: true }))
}

// bu sayfada req yerine reg yazarak hatalar yapmışım, düzeltip tekrar deneyeceğim.