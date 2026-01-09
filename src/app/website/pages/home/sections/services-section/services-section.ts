import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderSectionsHomePage } from '../../../../shared/header-sections-home-page/header-sections-home-page';

interface Service {
  _id: string;
  title: string;
  description: string;
  icon?: string;
  // image?: string;
  image: string | null | undefined;
}

interface IServicesSection {
  count: number;
  data: Service[];
}

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [CommonModule, HeaderSectionsHomePage],
  templateUrl: './services-section.html',
  styleUrl: './services-section.css',
})
export class ServicesSection {
  // ✅ Signal Input (Angular 17+)
  services = input<IServicesSection | null>(null);
}
