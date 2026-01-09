import { Component, input } from '@angular/core';
import { Client, ClientSection } from '../../../../../core/models/home-page.models';
import { HeaderSectionsHomePage } from '../../../../shared/header-sections-home-page/header-sections-home-page';

@Component({
  selector: 'app-clients-section',
  imports: [HeaderSectionsHomePage],
  templateUrl: './clients-section.html',
  styleUrl: './clients-section.css',
})
export class ClientsSection {
  // clients = input<Client[] | null>();
  clients = input<ClientSection | null>();
  constructor() {
    console.log('this.clients', this.clients());
  }
}
