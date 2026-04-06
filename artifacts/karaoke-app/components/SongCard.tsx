import React, { memo, useCallback } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import { useFavorites } from "@/context/FavoritesContext";
import { Song } from "@/types/song";

interface Props {
  song: Song;
  searchQuery?: string;
  onPress?: (song: Song) => void;
}

function highlightText(text: string, query: string, colors: ReturnType<typeof useColors>) {
  if (!query.trim()) {
    return <Text style={[styles.title, { color: colors.foreground }]}>{text}</Text>;
  }
  const lText = text.toLowerCase();
  const lQuery = query.toLowerCase();
  const idx = lText.indexOf(lQuery);
  if (idx === -1) {
    return <Text style={[styles.title, { color: colors.foreground }]}>{text}</Text>;
  }
  return (
    <Text style={[styles.title, { color: colors.foreground }]}>
      {text.slice(0, idx)}
      <Text style={{ backgroundColor: colors.primary + "33", color: colors.primary, fontFamily: "Inter_600SemiBold" }}>
        {text.slice(idx, idx + query.length)}
      </Text>
      {text.slice(idx + query.length)}
    </Text>
  );
}

const TYPE_CONFIG = {
  MIDI: { label: "MIDI", icon: "music" as const },
  MP3: { label: "MP3", icon: "headphones" as const },
  MTV: { label: "MTV", icon: "tv" as const },
};

const SongCard = memo(function SongCard({ song, searchQuery = "", onPress }: Props) {
  const colors = useColors();
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(song.id);
  const typeConfig = TYPE_CONFIG[song.type] || TYPE_CONFIG.MIDI;

  const typeColor =
    song.type === "MIDI"
      ? colors.midi
      : song.type === "MP3"
      ? colors.mp3
      : colors.mtv;

  const handleFav = useCallback(() => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    toggleFavorite(song.id);
  }, [song.id, toggleFavorite]);

  const handlePress = useCallback(() => {
    if (onPress) onPress(song);
  }, [song, onPress]);

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <View style={[styles.numberBadge, { backgroundColor: colors.surfaceHighlight }]}>
        <Text style={[styles.number, { color: colors.primary }]}>
          {song.number}
        </Text>
      </View>

      <View style={styles.info}>
        {highlightText(song.title, searchQuery, colors)}
        <Text style={[styles.artist, { color: colors.mutedForeground }]} numberOfLines={1}>
          {song.artist}
        </Text>
        <View style={[styles.typeBadge, { backgroundColor: typeColor + "20" }]}>
          <Feather name={typeConfig.icon} size={10} color={typeColor} />
          <Text style={[styles.typeLabel, { color: typeColor }]}>{typeConfig.label}</Text>
          {song.originalType !== song.type && song.originalType !== "MTV" && (
            <Text style={[styles.categoryLabel, { color: typeColor + "99" }]}>
              {" "}· {song.originalType}
            </Text>
          )}
        </View>
      </View>

      <TouchableOpacity
        style={styles.favBtn}
        onPress={handleFav}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <Feather
          name={fav ? "heart" : "heart"}
          size={20}
          color={fav ? colors.favorite : colors.border}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
});

export default SongCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 12,
  },
  numberBadge: {
    width: 52,
    height: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  number: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.3,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: -0.2,
  },
  artist: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 3,
    marginTop: 2,
  },
  typeLabel: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
  },
  categoryLabel: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
  },
  favBtn: {
    padding: 4,
    flexShrink: 0,
  },
});
