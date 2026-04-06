import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { Song, SongType } from "@/types/song";
import songsData from "@/assets/songs.json";

const allSongs = songsData as Song[];

interface SectionData {
  title: string;
  data: Song[];
}

interface SongsContextType {
  allSongs: Song[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeFilters: SongType[];
  toggleFilter: (type: SongType) => void;
  filteredSongs: Song[];
  sections: SectionData[];
  totalCount: number;
}

const SongsContext = createContext<SongsContextType | null>(null);

function getSectionLetter(title: string): string {
  const first = title.charAt(0).toUpperCase();
  // Handle non-alpha characters
  if (first >= "A" && first <= "Z") return first;
  if (first >= "0" && first <= "9") return "#";
  return "~";
}

function fuzzyMatch(text: string, query: string): boolean {
  if (!query) return true;
  const lText = text.toLowerCase();
  const lQuery = query.toLowerCase();
  // Exact substring match first (fast path)
  if (lText.includes(lQuery)) return true;
  // Character sequence fuzzy match
  let qi = 0;
  for (let i = 0; i < lText.length && qi < lQuery.length; i++) {
    if (lText[i] === lQuery[qi]) qi++;
  }
  return qi === lQuery.length;
}

export function SongsProvider({ children }: { children: React.ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<SongType[]>([]);

  const toggleFilter = useCallback((type: SongType) => {
    setActiveFilters((prev) => {
      if (prev.includes(type)) return prev.filter((t) => t !== type);
      return [...prev, type];
    });
  }, []);

  const filteredSongs = useMemo(() => {
    let songs = allSongs;

    if (activeFilters.length > 0) {
      songs = songs.filter((s) => activeFilters.includes(s.type as SongType));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim();
      songs = songs.filter(
        (s) => fuzzyMatch(s.title, q) || fuzzyMatch(s.artist, q)
      );
    }

    return songs;
  }, [searchQuery, activeFilters]);

  const sections = useMemo((): SectionData[] => {
    if (searchQuery.trim()) return [];
    const map = new Map<string, Song[]>();
    for (const song of filteredSongs) {
      const letter = getSectionLetter(song.title);
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(song);
    }
    const result: SectionData[] = [];
    const keys = [...map.keys()].sort((a, b) => {
      if (a === "#") return -1;
      if (b === "#") return 1;
      if (a === "~") return 1;
      if (b === "~") return -1;
      return a.localeCompare(b);
    });
    for (const key of keys) {
      result.push({ title: key, data: map.get(key)! });
    }
    return result;
  }, [filteredSongs, searchQuery]);

  return (
    <SongsContext.Provider
      value={{
        allSongs,
        searchQuery,
        setSearchQuery,
        activeFilters,
        toggleFilter,
        filteredSongs,
        sections,
        totalCount: filteredSongs.length,
      }}
    >
      {children}
    </SongsContext.Provider>
  );
}

export function useSongs() {
  const ctx = useContext(SongsContext);
  if (!ctx) throw new Error("useSongs must be used within SongsProvider");
  return ctx;
}
