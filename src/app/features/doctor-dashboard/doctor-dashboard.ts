import { Component, inject } from '@angular/core';
import { AsyncPipe, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import {PatientService} from '../../core/services/patient.service';
import {MockDbService} from '../../core/services/mock-db.service';
import {SectionHeader} from '../../shared/section-header/section-header';


@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [NgIf, AsyncPipe, MatCardModule, MatTableModule, MatButtonModule, SectionHeader],
  templateUrl: './doctor-dashboard.html',
  styleUrl: './doctor-dashboard.scss',
})
export class DoctorDashboard {
  private svc = inject(PatientService);
  private db = inject(MockDbService);
  private router = inject(Router);

  pacienti: any[] = [];
  coloane = ['nume', 'email', 'ultimScor', 'actiuni'];

  constructor() {
    this.svc.getPacienti().subscribe((p) => {
      const rezultate = this.db.snapshot().rezultate;
      this.pacienti = p.map((x) => {
        const r = rezultate.find((rr) => rr.pacientId === x.id);
        return {
          ...x,
          ultim: r ? Math.round(r.scor * 100) : null,
          nivel: r?.nivel ?? null,
        };
      });
    });
  }

  deschide(id: string) {
    this.router.navigate(['/medic/pacient', id]);
  }
}
