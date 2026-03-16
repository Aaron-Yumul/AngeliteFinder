import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Item, ItemsService } from '../../services/items';
import { ItemCardComponent } from '../item-card/item-card';

@Component({
  selector: 'app-browse-items',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, RouterLink, ItemCardComponent],
  templateUrl: './browse-items.html',
  styleUrls: ['./browse-items.scss']
})
export class BrowseItemsComponent implements OnInit {
  allItems: Item[] = [];
  filteredItems: Item[] = [];
  activeFilter: 'all' | 'lost' | 'found' = 'all';
  searchQuery = '';

  constructor(private itemsService: ItemsService) {}

  ngOnInit() {
    this.itemsService.getItems().subscribe(items => {
      this.allItems = items.filter(i => i.status === 'active').slice(0, 8);
      this.applyFilter();
    });
  }

  setFilter(f: 'all' | 'lost' | 'found') { this.activeFilter = f; this.applyFilter(); }
  onSearch() { this.applyFilter(); }

  applyFilter() {
    let items = this.allItems;
    if (this.activeFilter !== 'all') items = items.filter(i => i.type === this.activeFilter);
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      items = items.filter(i =>
        i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q) ||
        i.location.toLowerCase().includes(q) || i.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    this.filteredItems = items;
  }
}
