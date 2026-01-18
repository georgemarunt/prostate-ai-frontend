import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import {AuthService} from '../../core/services/auth.service';
import {PatientService} from '../../core/services/patient.service';
import {RezultatRisc} from '../../core/models/result.model';
import {KpiCard} from '../../shared/kpi-card/kpi-card';
import {SectionHeader} from '../../shared/section-header/section-header';
import {DatePipe, DecimalPipe, NgIf} from '@angular/common';


@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatProgressBarModule,
    MatTableModule,
    KpiCard,
    SectionHeader,
    DatePipe,
    DecimalPipe,
    NgIf
  ],
  templateUrl: './patient-dashboard.html',
  styleUrl: './patient-dashboard.scss',
})
export class PatientDashboard {
  private auth = inject(AuthService);
  private service = inject(PatientService);
  private fb = inject(FormBuilder);

  loading = false;
  fisiere: string[] = [];

  rezultate: RezultatRisc[] = [];
  coloane = ['data', 'scor', 'nivel', 'model'];

  user = computed(() => this.auth.snapshot());
  pacientId = computed(() => this.user()?.pacientId ?? '');

  form = this.fb.group({
    psaTotal: [6.2, [Validators.required, Validators.min(0)]],
    psaLiber: [0.9, [Validators.min(0)]],
    volumProstata: [45, [Validators.min(0)]],
  });

  constructor() {
    this.incarca();
  }

  incarca() {
    const pid = this.pacientId();
    if (!pid) return;
    this.service.getRezultatePacient(pid).subscribe((r) => (this.rezultate = r));
  }

  onFisiere(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const files = input.files ? Array.from(input.files) : [];
    this.fisiere = files.map((f) => f.name);
  }

  genereaza() {
    if (this.form.invalid) return;
    const pid = this.pacientId();
    if (!pid) return;

    this.loading = true;
    const valori = this.form.value as any;

    // @ts-ignore
    this.service.genereazaScor(pid, valori, this.fisiere).subscribe((rez) => {
      this.loading = false;
      if (rez) {
        this.rezultate = [rez, ...this.rezultate];
        this.fisiere = [];
      }
    });
  }

  ultim() {
    return this.rezultate[0] ?? null;
  }

  procent() {
    const u = this.ultim();
    return u ? Math.round(u.scor * 100) : 0;
  }
}
