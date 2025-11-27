export interface ShowItem {
  id: number;
  name: string;
  image: string;
  rating: number | null;
  premiered: string | null;
}

export interface WatchlistItem {
  serie_id: number;
  titulo_formateado: string;
  es_top: boolean;
}
