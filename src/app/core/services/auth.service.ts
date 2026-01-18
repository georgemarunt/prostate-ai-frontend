import { Injectable } from '@angular/core';
import { BehaviorSubject, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { MockDbService } from './mock-db.service';
import { Rol, Utilizator } from '../models/user.model';

function uid(prefix = 'u') {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private user$ = new BehaviorSubject<Utilizator | null>(this.load());

  constructor(private db: MockDbService) {}

  utilizatorCurent() {
    return this.user$.asObservable();
  }

  snapshot() {
    return this.user$.value;
  }

  esteAutentificat() {
    return !!this.user$.value;
  }

  login(email: string, rol: Rol) {
    const numeAfisat = rol === 'PACIENT' ? 'Cont Pacient' : rol === 'MEDIC' ? 'Cont Medic' : 'Cont Admin';

    return of(true).pipe(
      delay(350),
      map(() => {
        let pacientId: string | undefined;

        if (rol === 'PACIENT') {
          const existent = this.db.snapshot().pacienti.find((p) => p.email.toLowerCase() === email.toLowerCase());
          const p = existent ?? this.db.addPacient(email, email.split('@')[0] ?? 'Pacient');
          pacientId = p.id;
        }

        const u: Utilizator = { id: uid(), email, rol, numeAfisat, pacientId };
        this.user$.next(u);
        localStorage.setItem('prostate_ai_user_v1', JSON.stringify(u));
        return u;
      })
    );
  }

  logout() {
    this.user$.next(null);
    localStorage.removeItem('prostate_ai_user_v1');
  }

  private load() {
    const raw = localStorage.getItem('prostate_ai_user_v1');
    return raw ? (JSON.parse(raw) as Utilizator) : null;
  }
}
