import { Component, Input } from '@angular/core';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-section-header',
  standalone: true,
  templateUrl: './section-header.html',
  styleUrl: './section-header.scss',
  imports: [
    NgIf
  ]
})
export class SectionHeader {
  @Input({ required: true }) titlu!: string;
  @Input() subtitlu?: string;
}
