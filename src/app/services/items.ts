import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Item {
  id: string;
  type: 'lost' | 'found';
  title: string;
  category: string;
  description: string;
  location: string;
  date: string;
  reporterName: string;
  reporterContact: string;
  status: 'active' | 'resolved';
  imageUrl?: string;
  tags: string[];
}

@Injectable({ providedIn: 'root' })
export class ItemsService {
  private items$ = new BehaviorSubject<Item[]>([
    {
      id: '1', type: 'lost', title: 'Black Leather Wallet',
      category: 'Accessories', description: 'Black bi-fold wallet with student ID, some cash, and 2 ATM cards inside. Lost somewhere in the Engineering building.',
      location: 'Engineering Building', date: '2025-03-14', reporterName: 'Juan dela Cruz',
      reporterContact: '09171234567', status: 'active',
      imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80',
      tags: ['wallet', 'leather', 'black', 'ID']
    },
    {
      id: '2', type: 'found', title: 'Apple AirPods Pro',
      category: 'Electronics', description: 'Found white AirPods Pro case near the library entrance. Case has a small sticker on it.',
      location: 'Main Library', date: '2025-03-13', reporterName: 'Maria Santos',
      reporterContact: '09281234567', status: 'active',
      imageUrl: 'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=400&q=80',
      tags: ['airpods', 'apple', 'earphones', 'white']
    },
    {
      id: '3', type: 'lost', title: 'Blue Hydro Flask',
      category: 'Personal Items', description: 'Large 32oz blue Hydro Flask water bottle with HAU sticker and name written at the bottom.',
      location: 'Gymnasium', date: '2025-03-12', reporterName: 'Carlo Reyes',
      reporterContact: '09391234567', status: 'active',
      imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80',
      tags: ['water bottle', 'hydro flask', 'blue']
    },
    {
      id: '4', type: 'found', title: 'HAU ID Card',
      category: 'Documents', description: 'Found student ID for College of Business. Owner may claim at the OSA office.',
      location: 'Cafeteria', date: '2025-03-11', reporterName: 'Anne Villanueva',
      reporterContact: 'security@hau.edu.ph', status: 'active',
      imageUrl: 'https://images.unsplash.com/photo-1618044733300-9472054094ee?w=400&q=80',
      tags: ['ID', 'student ID', 'card']
    },
    {
      id: '5', type: 'lost', title: 'Scientific Calculator (Casio fx-991)',
      category: 'School Supplies', description: 'Casio fx-991ES Plus calculator with name "RJ Manalo" written on the back with marker.',
      location: 'Room 204 - Science Building', date: '2025-03-10', reporterName: 'RJ Manalo',
      reporterContact: '09501234567', status: 'active',
      imageUrl: 'https://images.unsplash.com/photo-1564473185935-58f8b0ef7d60?w=400&q=80',
      tags: ['calculator', 'casio', 'scientific', 'school']
    },
    {
      id: '6', type: 'found', title: 'Black Umbrella',
      category: 'Personal Items', description: 'Compact black umbrella found near the Admin building steps during the rain.',
      location: 'Administration Building', date: '2025-03-09', reporterName: 'Security Guard',
      reporterContact: 'security@hau.edu.ph', status: 'active',
      imageUrl: 'https://images.unsplash.com/photo-1551524164-6cf36ac13a58?w=400&q=80',
      tags: ['umbrella', 'black', 'compact']
    },
    {
      id: '7', type: 'lost', title: 'Gold Bracelet',
      category: 'Jewelry', description: 'Thin gold chain bracelet with a small heart pendant. Very sentimental. Last seen in the NSTP classroom.',
      location: 'NSTP Room', date: '2025-03-08', reporterName: 'Bianca Lim',
      reporterContact: '09621234567', status: 'active',
      imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80',
      tags: ['bracelet', 'gold', 'jewelry', 'heart']
    },
    {
      id: '8', type: 'found', title: 'Notebook (Engineering Notes)',
      category: 'School Supplies', description: 'Spiral notebook with handwritten engineering notes. Has a drawing of a robot on the cover.',
      location: 'Engineering Building Lobby', date: '2025-03-07', reporterName: 'Paul Torres',
      reporterContact: '09731234567', status: 'active',
      imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80',
      tags: ['notebook', 'notes', 'engineering', 'spiral']
    }
  ]);

  getItems(): Observable<Item[]> { return this.items$.asObservable(); }
  getLostItems(): Item[] { return this.items$.getValue().filter(i => i.type === 'lost'); }
  getFoundItems(): Item[] { return this.items$.getValue().filter(i => i.type === 'found'); }

  addItem(item: Omit<Item, 'id' | 'status'>): void {
    const current = this.items$.getValue();
    const newItem: Item = { ...item, id: Date.now().toString(), status: 'active' };
    this.items$.next([newItem, ...current]);
  }

  resolveItem(id: string): void {
    const updated = this.items$.getValue().map(i => i.id === id ? { ...i, status: 'resolved' as const } : i);
    this.items$.next(updated);
  }

  searchItems(query: string, type?: 'lost' | 'found'): Item[] {
    const q = query.toLowerCase();
    return this.items$.getValue().filter(i => {
      const matchType = !type || i.type === type;
      const matchQuery = !q || i.title.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.location.toLowerCase().includes(q) ||
        i.tags.some(t => t.toLowerCase().includes(q));
      return matchType && matchQuery && i.status === 'active';
    });
  }
}
