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
  if (lText.includes(lQuery)) return true;
  // Character sequence fuzzy match
  let qi = 0;
  for (let i = 0; i < lText.length && qi < lQuery.length; i++) {
    if (lText[i] === lQuery[qi]) qi++;
  }
  return qi === lQuery.length;
}

/**
 * Lower score = more relevant.
 * 0 = title starts with query
 * 1 = a word in the title starts with query
 * 2 = title contains query anywhere
 * 3 = artist starts with query
 * 4 = a word in the artist starts with query
 * 5 = artist contains query anywhere
 * 6 = fuzzy-only match
 */
function relevanceScore(song: Song, q: string): number {
  const lq = q.toLowerCase();
  const lt = song.title.toLowerCase();
  const la = song.artist.toLowerCase();

  if (lt.startsWith(lq)) return 0;
  if (lt.split(/\s+/).some((w) => w.startsWith(lq))) return 1;
  if (lt.includes(lq)) return 2;
  if (la.startsWith(lq)) return 3;
  if (la.split(/\s+/).some((w) => w.startsWith(lq))) return 4;
  if (la.includes(lq)) return 5;
  return 6;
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

    const q = searchQuery.trim();
    if (q) {
      songs = songs.filter(
        (s) => fuzzyMatch(s.title, q) || fuzzyMatch(s.artist, q)
      );
      // Sort by relevance: title-starts-with first, then word-match, then contains, etc.
      songs = [...songs].sort((a, b) => {
        const sa = relevanceScore(a, q);
        const sb = relevanceScore(b, q);
        if (sa !== sb) return sa - sb;
        // Within the same relevance tier, sort alphabetically by title
        return a.title.localeCompare(b.title);
      });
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
