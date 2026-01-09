import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-header-pages',
  imports: [CommonModule],
  templateUrl: './header-pages.html',
  styleUrl: './header-pages.css',
})
export class HeaderPages {
  @Input({ required: true }) title: string = '';
  @Input() description: string = '';
  @Input() align: 'start' | 'center' | 'end' = 'center';
}
