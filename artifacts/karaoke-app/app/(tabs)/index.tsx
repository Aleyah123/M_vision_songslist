import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  SectionList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useSongs } from "@/context/SongsContext";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import SongCard from "@/components/SongCard";
import AlphaIndex from "@/components/AlphaIndex";
import SongDetailModal from "@/components/SongDetailModal";
import { Song, SongType } from "@/types/song";

export default function SearchScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const {
    searchQuery,
    setSearchQuery,
    activeFilters,
    toggleFilter,
    filteredSongs,
    sections,
    totalCount,
  } = useSongs();
  const sectionListRef = useRef<SectionList>(null);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading] = useState(false);

  const availableLetters = useMemo(() => {
    const s = new Set<string>();
    sections.forEach((sec) => s.add(sec.title));
    return s;
  }, [sections]);

  const handleLetterPress = useCallback((letter: string) => {
    if (!sectionListRef.current) return;
    const idx = sections.findIndex((s) => s.title === letter);
    if (idx !== -1) {
      sectionListRef.current.scrollToLocation({
        sectionIndex: idx,
        itemIndex: 0,
        animated: true,
        viewPosition: 0,
      });
    }
  }, [sections]);

  const handleSongPress = useCallback((song: Song) => {
    setSelectedSong(song);
    setModalVisible(true);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Song }) => (
      <SongCard song={item} searchQuery={searchQuery} onPress={handleSongPress} />
    ),
    [searchQuery, handleSongPress]
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: { title: string } }) => (
      <View
        style={[styles.sectionHeader, { backgroundColor: colors.sectionHeader }]}
      >
        <Text style={[styles.sectionHeaderText, { color: colors.sectionHeaderText, fontFamily: "Inter_700Bold" }]}>
          {section.title}
        </Text>
      </View>
    ),
    [colors]
  );

  const keyExtractor = useCallback((item: Song) => String(item.id), []);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  // When searching, use flat list style via sections with single section
  const displaySections = useMemo(() => {
    if (searchQuery.trim()) {
      return [{ title: "Results", data: filteredSongs }];
    }
    return sections;
  }, [searchQuery, filteredSongs, sections]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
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
        <View style={styles.headerTop}>
          <Text style={[styles.appTitle, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>
            Megavision
          </Text>
          <Text style={[styles.appSub, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
            Karaoke
          </Text>
        </View>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <FilterBar
          activeFilters={activeFilters}
          onToggle={toggleFilter}
          totalCount={totalCount}
        />
      </View>

      {/* Song List */}
      <View style={styles.listWrapper}>
        {loading ? (
          <ActivityIndicator
            style={styles.loader}
            color={colors.primary}
            size="large"
          />
        ) : displaySections.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyTitle, { color: colors.mutedForeground, fontFamily: "Inter_600SemiBold" }]}>
              No songs found
            </Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              Try a different search or filter
            </Text>
          </View>
        ) : (
          <SectionList
            ref={sectionListRef}
            sections={displaySections}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            renderSectionHeader={searchQuery.trim() ? undefined : renderSectionHeader}
            stickySectionHeadersEnabled={!searchQuery.trim()}
            contentContainerStyle={{
              paddingTop: 8,
              paddingBottom: bottomPad + 100,
              paddingRight: 24,
            }}
            initialNumToRender={20}
            maxToRenderPerBatch={20}
            windowSize={10}
            removeClippedSubviews={Platform.OS !== "web"}
            getItemLayout={undefined}
            showsVerticalScrollIndicator={false}
          />
        )}

        {/* Alpha index sidebar - only when not searching */}
        {!searchQuery.trim() && sections.length > 0 && (
          <AlphaIndex
            onLetterPress={handleLetterPress}
            availableLetters={availableLetters}
          />
        )}
      </View>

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
    paddingBottom: 8,
    borderBottomWidth: 1,
    gap: 10,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 6,
  },
  appTitle: {
    fontSize: 24,
  },
  appSub: {
    fontSize: 16,
  },
  listWrapper: {
    flex: 1,
    position: "relative",
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginTop: 4,
  },
  sectionHeaderText: {
    fontSize: 13,
    letterSpacing: 1,
  },
  loader: {
    marginTop: 60,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
  },
});
