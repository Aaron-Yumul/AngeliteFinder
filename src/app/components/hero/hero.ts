import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ItemsService } from '../../services/items';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrls: ['./hero.scss']
})
export class HeroComponent implements OnInit {
  lostCount = 0;
  foundCount = 0;
  constructor(private itemsService: ItemsService) {}
  ngOnInit() {
    this.lostCount = this.itemsService.getLostItems().length;
    this.foundCount = this.itemsService.getFoundItems().length;
  }
}
