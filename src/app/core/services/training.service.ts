import { Injectable } from '@angular/core';
import { MockDbService } from './mock-db.service';
import { interval, of } from 'rxjs';
import { delay, takeWhile, tap } from 'rxjs/operators';

function versiuneNoua() {
  const major = 1;
  const minor = Math.floor(Math.random() * 9) + 1;
  const patch = Math.floor(Math.random() * 9);
  return `model_v${major}.${minor}.${patch}`;
}

@Injectable({ providedIn: 'root' })
export class TrainingService {
  constructor(private db: MockDbService) {}

  getStare() {
    return this.db.select();
  }

  pornesteAntrenare() {
    const job = this.db.addJob({
      dataStartISO: new Date().toISOString(),
      status: 'IN_CURS',
      progres: 0,
    });

    const fail = Math.random() < 0.12;

    interval(350)
      .pipe(
        tap(() => {
          const curent = this.db.snapshot().joburi.find((j) => j.id === job.id);
          if (!curent || curent.status !== 'IN_CURS') return;

          const nextProg = Math.min(100, (curent.progres ?? 0) + (Math.random() * 12 + 6));
          this.db.patchJob(job.id, { progres: Math.round(nextProg) });

          if (nextProg >= 100) {
            if (fail) {
              this.db.patchJob(job.id, { status: 'ESUAT', progres: 100 });
              return;
            }
            const v = versiuneNoua();
            this.db.registerModel(v);
            this.db.patchJob(job.id, {
              status: 'FINALIZAT',
              progres: 100,
              acuratete: Math.round((0.86 + Math.random() * 0.10) * 1000) / 1000,
              versiuneModel: v,
            });
          }
        }),
        takeWhile(() => {
          const curent = this.db.snapshot().joburi.find((j) => j.id === job.id);
          return curent ? curent.status === 'IN_CURS' : false;
        }, true)
      )
      .subscribe();

    return of(job).pipe(delay(200));
  }

  seteazaModelActiv(v: string) {
    this.db.setModelActiv(v);
    return of(true).pipe(delay(150));
  }
}
