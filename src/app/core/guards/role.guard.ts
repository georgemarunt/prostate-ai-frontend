import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Rol } from '../models/user.model';

export const roleGuard =
  (roles: Rol[]): CanActivateFn =>
    () => {
      const auth = inject(AuthService);
      const router = inject(Router);

      const u = auth.snapshot();
      if (u && roles.includes(u.rol)) return true;

      router.navigateByUrl('/');
      return false;
    };
