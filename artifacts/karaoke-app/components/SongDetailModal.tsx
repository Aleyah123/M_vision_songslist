import React, { useCallback } from "react";
import {
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useFavorites } from "@/context/FavoritesContext";
import { Song } from "@/types/song";

interface Props {
  song: Song | null;
  visible: boolean;
  onClose: () => void;
}

const TYPE_CONFIG = {
  MIDI: { label: "MIDI", icon: "music" as const, description: "MIDI karaoke track" },
  MP3: { label: "MP3", icon: "headphones" as const, description: "MP3 audio track" },
  MTV: { label: "MTV", icon: "tv" as const, description: "Music video" },
};

export default function SongDetailModal({ song, visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleFav = useCallback(() => {
    if (!song) return;
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    toggleFavorite(song.id);
  }, [song, toggleFavorite]);

  if (!song) return null;

  const fav = isFavorite(song.id);
  const typeConfig = TYPE_CONFIG[song.type] || TYPE_CONFIG.MIDI;
  const typeColor =
    song.type === "MIDI" ? colors.midi : song.type === "MP3" ? colors.mp3 : colors.mtv;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>

      <View
        style={[
          styles.sheet,
          {
            backgroundColor: colors.card,
            paddingBottom: insets.bottom + 16,
          },
        ]}
      >
        <View style={[styles.handle, { backgroundColor: colors.border }]} />

        <View style={styles.header}>
          <View style={[styles.numberBig, { backgroundColor: colors.surfaceHighlight }]}>
            <Text style={[styles.numberBigText, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>
              {song.number}
            </Text>
          </View>
          <TouchableOpacity onPress={handleFav} style={styles.favBig}>
            <Feather name="heart" size={26} color={fav ? colors.favorite : colors.border} />
          </TouchableOpacity>
        </View>

        <Text style={[styles.bigTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
          {song.title}
        </Text>
        <Text style={[styles.bigArtist, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
          {song.artist}
        </Text>

        <View style={styles.meta}>
          <View style={[styles.metaChip, { backgroundColor: typeColor + "20" }]}>
            <Feather name={typeConfig.icon} size={14} color={typeColor} />
            <Text style={[styles.metaText, { color: typeColor, fontFamily: "Inter_600SemiBold" }]}>
              {typeConfig.label}
            </Text>
          </View>
          {song.originalType !== song.type && (
            <View style={[styles.metaChip, { backgroundColor: colors.muted }]}>
              <Text style={[styles.metaText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {song.originalType}
              </Text>
            </View>
          )}
          {song.category && (
            <View style={[styles.metaChip, { backgroundColor: colors.muted }]}>
              <Text style={[styles.metaText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {song.category}
              </Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={[styles.closeBtn, { backgroundColor: colors.muted, borderColor: colors.border }]}
          onPress={onClose}
        >
          <Text style={[styles.closeBtnText, { color: colors.mutedForeground, fontFamily: "Inter_500Medium" }]}>
            Close
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  sheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  numberBig: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  numberBigText: {
    fontSize: 28,
  },
  favBig: {
    padding: 8,
  },
  bigTitle: {
    fontSize: 24,
    marginBottom: 6,
    lineHeight: 30,
  },
  bigArtist: {
    fontSize: 16,
    marginBottom: 20,
  },
  meta: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 28,
  },
  metaChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  metaText: {
    fontSize: 13,
  },
  closeBtn: {
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 14,
    alignItems: "center",
  },
  closeBtnText: {
    fontSize: 16,
  },
});
