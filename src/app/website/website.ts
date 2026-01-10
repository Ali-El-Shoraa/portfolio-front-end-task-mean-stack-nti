import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';
import { LoadingComponent } from './shared/loading-component/loading-component';

@Component({
  selector: 'app-website',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './website.html',
  styleUrl: './website.css',
})
export class Website {}
