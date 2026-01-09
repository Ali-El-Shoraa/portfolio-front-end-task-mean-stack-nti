import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  navLinks = [
    { path: '/', label: 'الرئيسية' },
    { path: 'blogs', label: 'المدونة' },
    { path: 'pricing', label: 'الأسعار' },
    { path: 'portfolios', label: 'معرض الأعمال' },
    // { path: 'team', label: 'فريق العمل' },
    // { path: 'contact', label: 'اتصل بنا' },
  ];
}
