import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Pacient } from '../models/patient.model';
import { JobAntrenare } from '../models/training.model';
import { RezultatRisc } from '../models/result.model';

type DbState = {
  pacienti: Pacient[];
  rezultate: RezultatRisc[];
  joburi: JobAntrenare[];
  modelActiv: string;
  modele: string[];
};

const KEY = 'prostate_ai_mock_db_v1';

function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

function nivelDinScor(s: number) {
  if (s < 0.33) return 'Scazut' as const;
  if (s < 0.66) return 'Mediu' as const;
  return 'Ridicat' as const;
}

@Injectable({ providedIn: 'root' })
export class MockDbService {
  private state$ = new BehaviorSubject<DbState>(this.load());

  snapshot() {
    return this.state$.value;
  }

  select() {
    return this.state$.asObservable();
  }

  update(patch: Partial<DbState>) {
    const next = { ...this.state$.value, ...patch };
    this.state$.next(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  addPacient(email: string, nume: string) {
    const p: Pacient = {
      id: uid('p'),
      email,
      nume,
      varsta: 45,
      istoricFamilial: false,
    };
    this.update({ pacienti: [p, ...this.snapshot().pacienti] });
    return p;
  }

  addRezultat(r: Omit<RezultatRisc, 'id'>) {
    const rezultat: RezultatRisc = { ...r, id: uid('r') };
    this.update({ rezultate: [rezultat, ...this.snapshot().rezultate] });
    return rezultat;
  }

  addJob(job: Omit<JobAntrenare, 'id'>) {
    const j: JobAntrenare = { ...job, id: uid('job') };
    this.update({ joburi: [j, ...this.snapshot().joburi] });
    return j;
  }

  patchJob(id: string, patch: Partial<JobAntrenare>) {
    const joburi = this.snapshot().joburi.map((j) => (j.id === id ? { ...j, ...patch } : j));
    this.update({ joburi });
  }

  setModelActiv(v: string) {
    this.update({ modelActiv: v });
  }

  registerModel(v: string) {
    const modele = Array.from(new Set([v, ...this.snapshot().modele]));
    this.update({ modele });
  }

  calculeazaScor(valori: { psaTotal: number; psaLiber?: number; volumProstata?: number; varsta: number; istoricFamilial: boolean }) {
    const psa = valori.psaTotal ?? 0;
    const liber = valori.psaLiber ?? 0;
    const raport = psa > 0 ? liber / psa : 0;
    const volum = valori.volumProstata ?? 45;

    const componentaPsa = clamp01(psa / 20);
    const componentaRaport = clamp01(1 - raport);
    const componentaVarsta = clamp01((valori.varsta - 40) / 40);
    const componentaVolum = clamp01((70 - volum) / 70);
    const componentaIstoric = valori.istoricFamilial ? 0.15 : 0;

    const scor = clamp01(0.45 * componentaPsa + 0.25 * componentaRaport + 0.15 * componentaVarsta + 0.10 * componentaVolum + componentaIstoric);

    const nivel = nivelDinScor(scor);
    const explicatie =
      nivel === 'Scazut'
        ? 'Scorul este scazut. Monitorizarea periodica si discutia cu medicul sunt recomandate.'
        : nivel === 'Mediu'
          ? 'Scor moderat. Este recomandata evaluare clinica si interpretare impreuna cu medicul.'
          : 'Scor ridicat. Este recomandata consultatie medicala in cel mai scurt timp pentru investigatii suplimentare.';

    return { scor, nivel, explicatie };
  }

  private load(): DbState {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as DbState;

    const pacienti: Pacient[] = [
      { id: 'p_1', nume: 'Popescu Andrei', email: 'andrei@demo.ro', varsta: 52, istoricFamilial: true },
      { id: 'p_2', nume: 'Ionescu Mihai', email: 'mihai@demo.ro', varsta: 47, istoricFamilial: false },
    ];

    const rezultate: RezultatRisc[] = [
      {
        id: 'r_1',
        pacientId: 'p_1',
        dataISO: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
        scor: 0.71,
        nivel: 'Ridicat',
        explicatie: 'Scor ridicat. Este recomandata consultatie medicala in cel mai scurt timp pentru investigatii suplimentare.',
        valori: { psaTotal: 12.4, psaLiber: 1.1, volumProstata: 38 },
        fisiere: [{ numeFisier: 'psa_popescu.pdf', dataIncarcareISO: new Date().toISOString() }],
        modelVersiune: 'model_v1.0',
      },
      {
        id: 'r_2',
        pacientId: 'p_2',
        dataISO: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
        scor: 0.29,
        nivel: 'Scazut',
        explicatie: 'Scorul este scazut. Monitorizarea periodica si discutia cu medicul sunt recomandate.',
        valori: { psaTotal: 3.8, psaLiber: 0.9, volumProstata: 55 },
        fisiere: [{ numeFisier: 'analize_ionescu.png', dataIncarcareISO: new Date().toISOString() }],
        modelVersiune: 'model_v1.0',
      },
    ];

    const joburi: JobAntrenare[] = [];

    return {
      pacienti,
      rezultate,
      joburi,
      modelActiv: 'model_v1.0',
      modele: ['model_v1.0'],
    };
  }
}
