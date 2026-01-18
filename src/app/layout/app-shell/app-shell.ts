import { Component, computed, inject } from '@angular/core';
import {Router, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {AsyncPipe, NgForOf, NgIf} from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    AsyncPipe,
    NgIf,
    MatToolbarModule,
    MatSidenavModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    NgForOf,
    RouterLinkActive,
  ],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
})
export class AppShell {
  private auth = inject(AuthService);
  private router = inject(Router);

  user$ = this.auth.utilizatorCurent();

  meniu = computed(() => {
    const u = this.auth.snapshot();
    if (!u) return [];
    if (u.rol === 'PACIENT')
      return [{ icon: 'monitor_heart', label: 'Panou pacient', link: '/pacient' }];
    if (u.rol === 'MEDIC')
      return [{ icon: 'groups', label: 'Panou medic', link: '/medic' }];
    return [{ icon: 'model_training', label: 'Panou admin', link: '/admin' }];
  });

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}

@Component({
  selector: 'app-role-redirect',
  standalone: true,
  template: '',
})
export class RoleRedirectComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  constructor() {
    const u = this.auth.snapshot();
    if (!u) {
      this.router.navigateByUrl('/login');
      return;
    }
    const path = u.rol === 'PACIENT' ? '/pacient' : u.rol === 'MEDIC' ? '/medic' : '/admin';
    this.router.navigateByUrl(path);
  }
}
