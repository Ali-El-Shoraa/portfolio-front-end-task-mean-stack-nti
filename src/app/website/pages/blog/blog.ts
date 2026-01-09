import { Component } from '@angular/core';
import { BlogContentSection } from './sections/blog-content-section/blog-content-section';
import { HeaderPages } from '../../shared/header-pages/header-pages';

@Component({
  selector: 'app-blog',
  imports: [BlogContentSection, HeaderPages],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {}
