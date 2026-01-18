import { Injectable } from '@angular/core';
import { MockDbService } from './mock-db.service';
import { of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { RezultatRisc, SetValori } from '../models/result.model';

@Injectable({ providedIn: 'root' })
export class PatientService {
  constructor(private db: MockDbService) {}

  getPacienti() {
    return of(this.db.snapshot().pacienti).pipe(delay(200));
  }

  getPacient(id: string) {
    return of(this.db.snapshot().pacienti.find((p) => p.id === id) ?? null).pipe(delay(200));
  }

  getRezultatePacient(pacientId: string) {
    return of(this.db.snapshot().rezultate.filter((r) => r.pacientId === pacientId)).pipe(delay(250));
  }

  genereazaScor(pacientId: string, valori: SetValori, fisiere: string[]) {
    const pacient = this.db.snapshot().pacienti.find((p) => p.id === pacientId);
    if (!pacient) return of(null).pipe(delay(200));

    const { scor, nivel, explicatie } = this.db.calculeazaScor({
      psaTotal: valori.psaTotal,
      psaLiber: valori.psaLiber,
      volumProstata: valori.volumProstata,
      varsta: pacient.varsta,
      istoricFamilial: pacient.istoricFamilial,
    });

    const modelVersiune = this.db.snapshot().modelActiv;

    const rezultat = this.db.addRezultat({
      pacientId,
      dataISO: new Date().toISOString(),
      scor,
      nivel,
      explicatie,
      valori,
      fisiere: fisiere.map((numeFisier) => ({ numeFisier, dataIncarcareISO: new Date().toISOString() })),
      modelVersiune,
    });

    return of(rezultat).pipe(delay(450));
  }
}
