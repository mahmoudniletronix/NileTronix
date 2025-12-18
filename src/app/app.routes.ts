import { Routes } from '@angular/router';
import { HomeComponent } from './Features/home-component/home-component';
import { AboutComponent } from './Features/about-component/about-component';
import { SolutionsComponent } from './Features/solutions-component/solutions-component';
import { OurWorkComponent } from './Features/our-work-component/our-work-component';
import { OurPartnersComponent } from './Features/our-partners-component/our-partners-component';
import { ContactUsComponent } from './Features/contact-us-component/contact-us-component';
import { OurTeamComponent } from './Features/our-team-component/our-team-component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  { path: 'about', component: AboutComponent },
  { path: 'solutions', component: SolutionsComponent },
  { path: 'our-work', component: OurWorkComponent },
  { path: 'our-partners', component: OurPartnersComponent },
  { path: 'contact', component: ContactUsComponent },
  { path: 'our-team', component: OurTeamComponent },
  { path: '**', redirectTo: '' },
];
