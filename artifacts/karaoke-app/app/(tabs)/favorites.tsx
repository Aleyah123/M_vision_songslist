import React, { useCallback, useMemo, useState } from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useFavorites } from "@/context/FavoritesContext";
import { useSongs } from "@/context/SongsContext";
import SongCard from "@/components/SongCard";
import SongDetailModal from "@/components/SongDetailModal";
import { Song } from "@/types/song";

export default function FavoritesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { favorites, isFavorite } = useFavorites();
  const { allSongs } = useSongs();
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const favoriteSongs = useMemo(
    () => allSongs.filter((s) => isFavorite(s.id)),
    [allSongs, favorites, isFavorite]
  );

  const handleSongPress = useCallback((song: Song) => {
    setSelectedSong(song);
    setModalVisible(true);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Song }) => (
      <SongCard song={item} onPress={handleSongPress} />
    ),
    [handleSongPress]
  );

  const keyExtractor = useCallback((item: Song) => String(item.id), []);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.background,
            paddingTop: topPad + 8,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
            Favorites
          </Text>
          {favoriteSongs.length > 0 && (
            <View style={[styles.badge, { backgroundColor: colors.primary }]}>
              <Text style={[styles.badgeText, { color: colors.primaryForeground, fontFamily: "Inter_600SemiBold" }]}>
                {favoriteSongs.length}
              </Text>
            </View>
          )}
        </View>
      </View>

      {favoriteSongs.length === 0 ? (
        <View style={styles.emptyState}>
          <Feather name="heart" size={48} color={colors.border} />
          <Text style={[styles.emptyTitle, { color: colors.mutedForeground, fontFamily: "Inter_600SemiBold" }]}>
            No favorites yet
          </Text>
          <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            Tap the heart icon on any song to add it here
          </Text>
        </View>
      ) : (
        <FlatList
          data={favoriteSongs}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          contentContainerStyle={{
            paddingTop: 8,
            paddingBottom: bottomPad + 100,
          }}
          initialNumToRender={20}
          showsVerticalScrollIndicator={false}
        />
      )}

      <SongDetailModal
        song={selectedSong}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  title: {
    fontSize: 28,
  },
  badge: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 14,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 20,
    marginTop: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
});
