import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../components/hero/hero';
import { BrowseItemsComponent } from '../../components/browse-items/browse-items';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, HeroComponent, BrowseItemsComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {
  steps = [
    { title: 'Submit a Report', desc: 'Fill out a quick form describing the lost or found item — include location, date, and a description.' },
    { title: 'Browse & Search', desc: 'Look through current reports and use the search to match descriptions to find your item.' },
    { title: 'Connect & Retrieve', desc: 'Contact the reporter directly or visit the OSA office to verify identity and reclaim the item.' }
  ];

  locations = [
    { svg: '<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>', name: 'Engineering Building', items: 12 },
    { svg: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>', name: 'Main Library', items: 9 },
    { svg: '<path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>', name: 'Cafeteria', items: 15 },
    { svg: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>', name: 'Gymnasium', items: 7 },
    { svg: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>', name: 'Administration', items: 6 },
    { svg: '<path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>', name: 'Science Building', items: 8 },
    { svg: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>', name: 'College of Business', items: 10 },
    { svg: '<rect x="1" y="3" width="15" height="13" rx="1"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>', name: 'Parking Area', items: 5 }
  ];
}
