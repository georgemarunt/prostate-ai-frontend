import { Component, inject } from '@angular/core';
import {DatePipe, NgIf, NgFor, DecimalPipe} from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import {PatientService} from '../../core/services/patient.service';
import {SectionHeader} from '../../shared/section-header/section-header';

@Component({
  selector: 'app-patient-detail',
  standalone: true,
  imports: [NgIf, NgFor, DatePipe, MatCardModule, MatTableModule, SectionHeader, DecimalPipe],
  templateUrl: './patient-detail.html',
  styleUrl: './patient-detail.scss',
})
export class PatientDetail {
  private route = inject(ActivatedRoute);
  private svc = inject(PatientService);

  pacient: any = null;
  rezultate: any[] = [];
  coloane = ['data', 'scor', 'nivel', 'model'];

  constructor() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.svc.getPacient(id).subscribe((p) => (this.pacient = p));
    this.svc.getRezultatePacient(id).subscribe((r) => (this.rezultate = r));
  }
}
