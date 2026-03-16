import { Component, Input } from '@angular/core';
import { NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { Item } from '../../services/items';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault],
  templateUrl: './item-card.html',
  styleUrls: ['./item-card.scss']
})
export class ItemCardComponent {
  @Input() item!: Item;
  showContact = false;

  formatDate(d: string): string {
    return new Date(d).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  onContact() { this.showContact = true; document.body.style.overflow = 'hidden'; }
  closeModal() { this.showContact = false; document.body.style.overflow = ''; }
}
