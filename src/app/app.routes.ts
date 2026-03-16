import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { LostItemsComponent } from './pages/lost-items/lost-items';
import { FoundItemsComponent } from './pages/found-items/found-items';
import { ReportComponent } from './pages/report/report';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'lost', component: LostItemsComponent },
  { path: 'found', component: FoundItemsComponent },
  { path: 'report', component: ReportComponent },
  { path: '**', redirectTo: '' }
];
