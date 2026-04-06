import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { SongType } from "@/types/song";

interface FilterOption {
  type: SongType;
  label: string;
  icon: keyof typeof Feather.glyphMap;
}

const FILTERS: FilterOption[] = [
  { type: "MIDI", label: "MIDI", icon: "music" },
  { type: "MP3", label: "MP3", icon: "headphones" },
  { type: "MTV", label: "MTV", icon: "tv" },
];

interface Props {
  activeFilters: SongType[];
  onToggle: (type: SongType) => void;
  totalCount: number;
}

export default function FilterBar({ activeFilters, onToggle, totalCount }: Props) {
  const colors = useColors();

  const typeColors: Record<SongType, string> = {
    MIDI: colors.midi,
    MP3: colors.mp3,
    MTV: colors.mtv,
    ALL: colors.primary,
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {FILTERS.map((f) => {
          const active = activeFilters.includes(f.type);
          const tColor = typeColors[f.type];
          return (
            <TouchableOpacity
              key={f.type}
              onPress={() => onToggle(f.type)}
              style={[
                styles.chip,
                {
                  backgroundColor: active ? tColor + "20" : colors.card,
                  borderColor: active ? tColor : colors.border,
                },
              ]}
              activeOpacity={0.7}
            >
              <Feather name={f.icon} size={13} color={active ? tColor : colors.mutedForeground} />
              <Text
                style={[
                  styles.label,
                  { color: active ? tColor : colors.mutedForeground, fontFamily: "Inter_600SemiBold" },
                ]}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
        <View style={[styles.countPill, { backgroundColor: colors.muted }]}>
          <Text style={[styles.countText, { color: colors.mutedForeground, fontFamily: "Inter_500Medium" }]}>
            {totalCount.toLocaleString()} songs
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 6,
  },
  scroll: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: "center",
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 5,
  },
  label: {
    fontSize: 13,
    letterSpacing: 0.3,
  },
  countPill: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  countText: {
    fontSize: 12,
  },
});
