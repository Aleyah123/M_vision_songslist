export interface Song {
  id: number;
  number: number;
  title: string;
  artist: string;
  category: string;
  type: "MIDI" | "MP3" | "MTV";
  originalType: string;
}

export type SongType = "MIDI" | "MP3" | "MTV" | "ALL";

export interface SearchFilters {
  query: string;
  types: SongType[];
}
