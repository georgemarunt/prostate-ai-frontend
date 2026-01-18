import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, NgIf, NgFor } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import {SectionHeader} from '../../shared/section-header/section-header';
import {TrainingService} from '../../core/services/training.service';


@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    NgIf,
    NgFor,
    AsyncPipe,
    DatePipe,
    MatCardModule,
    MatButtonModule,
    MatProgressBarModule,
    MatTableModule,
    MatSelectModule,
    MatFormFieldModule,
    SectionHeader,
  ],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboard {
  private training = inject(TrainingService);
  stare$ = this.training.getStare();

  coloane = ['data', 'status', 'progres', 'model', 'acuratete'];

  porneste() {
    this.training.pornesteAntrenare().subscribe();
  }

  activeaza(model: string) {
    this.training.seteazaModelActiv(model).subscribe();
  }
}
