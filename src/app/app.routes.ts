import { Routes } from '@angular/router';
import { NotFoundPage } from './website/pages/not-found-page/not-found-page';
import { Home } from './website/pages/home/home';
import { Pricing } from './website/pages/pricing/pricing';
import { Blog } from './website/pages/blog/blog';
import { ProjectDetailsPage } from './website/pages/project-details/project-details';
import { Website } from './website/website';
import { Dashboard } from './dashboard/dashboard';
import { PortfolioPage } from './website/pages/portfolio-page/portfolio-page';

export const routes: Routes = [
  {
    path: '',
    component: Website,

    children: [
      {
        path: '',
        component: Home,
      },
      {
        path: 'pricing',
        component: Pricing,
      },
      {
        path: 'blogs',
        component: Blog,
      },
      {
        path: 'blogs/:slug',
        component: Blog,
      },
      {
        path: 'portfolios',
        component: PortfolioPage,
      },
      {
        path: 'portfolio/:slug',
        component: ProjectDetailsPage,
      },
      {
        path: '**',
        component: NotFoundPage,
      },
    ],
  },
  {
    path: 'dashboard',
    component: Dashboard,

    // children: [{}],
  },
  // {
  //   path: '**',
  //   component: NotFoundPage,
  // },
];
