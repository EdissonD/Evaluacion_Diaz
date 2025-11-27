import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { TvmazeService } from '../tvmaze-service/tvmaze-service';
import { ShowItem, WatchlistItem } from '../models/models';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './main.html',
  styleUrls: ['./main.scss']
})
export class MainComponent implements OnInit {

  query: string = 'a';
  results: ShowItem[] = [];
  watchlist: WatchlistItem[] = [];
  readonly STORAGE_KEY = 'mi_watchlist';

  constructor(private api: TvmazeService) {}

  ngOnInit() {
    this.loadWatchlist();
    this.search();
  }

  search() {
    this.api.searchShows(this.query).subscribe(resp => {
      this.results = resp.map(x => ({
        id: x.show.id,
        name: x.show.name,
        image: x.show.image?.medium ?? '',
        rating: x.show.rating?.average ?? null,
        premiered: x.show.premiered ?? null
      }));
    });
  }

  loadWatchlist() {
    const data = localStorage.getItem(this.STORAGE_KEY);
    this.watchlist = data ? JSON.parse(data) : [];
  }

  saveWatchlist() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.watchlist));
  }

  isInWatchlist(id: number): boolean {
    return this.watchlist.some(item => item.serie_id === id);
  }

  toggleWatch(show: ShowItem) {
    if (this.isInWatchlist(show.id)) {
      this.watchlist = this.watchlist.filter(x => x.serie_id !== show.id);
    } else {
      const year = show.premiered ? show.premiered.substring(0, 4) : 'N/A';

      const item: WatchlistItem = {
        serie_id: show.id,
        titulo_formateado: `${show.name.toUpperCase()} (${year})`,
        es_top: show.rating !== null && show.rating >= 8
      };

      this.watchlist.push(item);
    }

    this.saveWatchlist();
  }

  getColor(rating: number | null) {
    return rating !== null && rating >= 8 ? 'gold' : '#e5e5e5';
  }

}
