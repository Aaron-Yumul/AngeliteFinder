import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Item, ItemsService } from '../../services/items';
import { ItemCardComponent } from '../../components/item-card/item-card';

@Component({
  selector: 'app-lost-items',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, RouterLink, ItemCardComponent],
  templateUrl: './lost-items.html',
  styleUrls: ['./lost-items.scss']
})
export class LostItemsComponent implements OnInit {
  allItems: Item[] = [];
  filteredItems: Item[] = [];
  searchQuery = '';
  selectedCategory = '';
  selectedLocation = '';
  categories = ['Electronics', 'Accessories', 'Documents', 'School Supplies', 'Personal Items', 'Jewelry', 'Clothing', 'Keys'];
  locations = ['Engineering Building', 'Main Library', 'Cafeteria', 'Gymnasium', 'Administration Building', 'Science Building', 'College of Business', 'NSTP Room', 'Parking Area'];

  constructor(private itemsService: ItemsService) {}

  ngOnInit() {
    this.itemsService.getItems().subscribe(items => {
      this.allItems = items.filter(i => i.type === 'lost' && i.status === 'active');
      this.applyFilters();
    });
  }

  applyFilters() {
    let items = [...this.allItems];
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      items = items.filter(i => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q) || i.tags.some(t => t.toLowerCase().includes(q)));
    }
    if (this.selectedCategory) items = items.filter(i => i.category === this.selectedCategory);
    if (this.selectedLocation) items = items.filter(i => i.location === this.selectedLocation);
    this.filteredItems = items;
  }
}
