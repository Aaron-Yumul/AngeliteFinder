import { Component } from '@angular/core';
import { NgIf, NgFor, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ItemsService } from '../../services/items';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, RouterLink, TitleCasePipe],
  templateUrl: './report.html',
  styleUrls: ['./report.scss']
})
export class ReportComponent {
  activeTab: 'lost' | 'found' = 'lost';
  submitted = false;
  today = new Date().toISOString().split('T')[0];
  tagsInput = '';

  formData = { title: '', category: '', description: '', location: '', date: new Date().toISOString().split('T')[0], reporterName: '', reporterContact: '' };

  categories = ['Electronics', 'Accessories', 'Documents', 'School Supplies', 'Personal Items', 'Jewelry', 'Clothing', 'Keys', 'Other'];
  locations = ['Engineering Building', 'Main Library', 'Cafeteria', 'Gymnasium', 'Administration Building', 'Science Building', 'College of Business', 'NSTP Room', 'Parking Area', 'Chapel', 'Sports Complex', 'Other'];

  constructor(private itemsService: ItemsService) {}

  setTab(t: 'lost' | 'found') { this.activeTab = t; }

  onSubmit() {
    const tags = this.tagsInput.split(',').map(t => t.trim()).filter(Boolean);
    this.itemsService.addItem({ ...this.formData, type: this.activeTab, tags });
    this.submitted = true;
  }

  resetForm() {
    this.submitted = false;
    this.formData = { title: '', category: '', description: '', location: '', date: this.today, reporterName: '', reporterContact: '' };
    this.tagsInput = '';
  }
}
