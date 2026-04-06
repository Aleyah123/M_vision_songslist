import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useSettings, ThemeMode } from "@/context/SettingsContext";
import { useSongs } from "@/context/SongsContext";

const THEME_OPTIONS: { mode: ThemeMode; label: string; icon: keyof typeof Feather.glyphMap }[] = [
  { mode: "system", label: "System", icon: "monitor" },
  { mode: "light", label: "Light", icon: "sun" },
  { mode: "dark", label: "Dark", icon: "moon" },
];

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { settings, updateSettings } = useSettings();
  const { allSongs } = useSongs();

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const typeCount = {
    MIDI: allSongs.filter((s) => s.type === "MIDI").length,
    MP3: allSongs.filter((s) => s.type === "MP3").length,
    MTV: allSongs.filter((s) => s.type === "MTV").length,
  };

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
        <Text style={[styles.title, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
          Settings
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 20,
          paddingBottom: bottomPad + 100,
          gap: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Theme Section */}
        <View>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground, fontFamily: "Inter_600SemiBold" }]}>
            APPEARANCE
          </Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {THEME_OPTIONS.map((opt, idx) => {
              const isActive = settings.themeMode === opt.mode;
              return (
                <React.Fragment key={opt.mode}>
                  <TouchableOpacity
                    style={styles.row}
                    onPress={() => updateSettings({ themeMode: opt.mode })}
                    activeOpacity={0.7}
                  >
                    <View style={styles.rowLeft}>
                      <Feather name={opt.icon} size={18} color={isActive ? colors.primary : colors.mutedForeground} />
                      <Text style={[styles.rowLabel, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>
                        {opt.label}
                      </Text>
                    </View>
                    {isActive && (
                      <Feather name="check" size={18} color={colors.primary} />
                    )}
                  </TouchableOpacity>
                  {idx < THEME_OPTIONS.length - 1 && (
                    <View style={[styles.divider, { backgroundColor: colors.border }]} />
                  )}
                </React.Fragment>
              );
            })}
          </View>
        </View>

        {/* Library Stats */}
        <View>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground, fontFamily: "Inter_600SemiBold" }]}>
            SONG LIBRARY
          </Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.statRow}>
              <View style={[styles.statBox, { backgroundColor: colors.midi + "15" }]}>
                <Feather name="music" size={20} color={colors.midi} />
                <Text style={[styles.statCount, { color: colors.midi, fontFamily: "Inter_700Bold" }]}>
                  {typeCount.MIDI.toLocaleString()}
                </Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                  MIDI
                </Text>
              </View>
              <View style={[styles.statBox, { backgroundColor: colors.mp3 + "15" }]}>
                <Feather name="headphones" size={20} color={colors.mp3} />
                <Text style={[styles.statCount, { color: colors.mp3, fontFamily: "Inter_700Bold" }]}>
                  {typeCount.MP3.toLocaleString()}
                </Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                  MP3
                </Text>
              </View>
              <View style={[styles.statBox, { backgroundColor: colors.mtv + "15" }]}>
                <Feather name="tv" size={20} color={colors.mtv} />
                <Text style={[styles.statCount, { color: colors.mtv, fontFamily: "Inter_700Bold" }]}>
                  {typeCount.MTV.toLocaleString()}
                </Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                  MTV
                </Text>
              </View>
            </View>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <Feather name="database" size={18} color={colors.mutedForeground} />
                <Text style={[styles.rowLabel, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>
                  Total Songs
                </Text>
              </View>
              <Text style={[styles.rowValue, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>
                {allSongs.length.toLocaleString()}
              </Text>
            </View>
          </View>
        </View>

        {/* About */}
        <View>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground, fontFamily: "Inter_600SemiBold" }]}>
            ABOUT
          </Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {/* App identity banner */}
            <View style={[styles.aboutBanner, { backgroundColor: colors.primary + "12" }]}>
              <Feather name="mic" size={28} color={colors.primary} />
              <View style={styles.aboutBannerText}>
                <Text style={[styles.aboutAppName, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
                  Megavision Karaoke
                </Text>
                <Text style={[styles.aboutTagline, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                  Your karaoke companion
                </Text>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <Feather name="tag" size={18} color={colors.mutedForeground} />
                <Text style={[styles.rowLabel, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>
                  Version
                </Text>
              </View>
              <Text style={[styles.rowValue, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                1.0.0
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <Feather name="user" size={18} color={colors.mutedForeground} />
                <Text style={[styles.rowLabel, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>
                  Made by
                </Text>
              </View>
              <Text style={[styles.rowValue, { color: colors.primary, fontFamily: "Inter_600SemiBold" }]}>
                Inggan
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <Feather name="gift" size={18} color={colors.mp3} />
                <Text style={[styles.rowLabel, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>
                  License
                </Text>
              </View>
              <View style={[styles.freeBadge, { backgroundColor: colors.mp3 + "20" }]}>
                <Text style={[styles.freeBadgeText, { color: colors.mp3, fontFamily: "Inter_600SemiBold" }]}>
                  Free for all users
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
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
  title: {
    fontSize: 28,
  },
  sectionTitle: {
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rowLabel: {
    fontSize: 16,
  },
  rowValue: {
    fontSize: 15,
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
  },
  aboutBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  aboutBannerText: {
    gap: 2,
  },
  aboutAppName: {
    fontSize: 17,
  },
  aboutTagline: {
    fontSize: 13,
  },
  freeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  freeBadgeText: {
    fontSize: 13,
  },
  statRow: {
    flexDirection: "row",
    padding: 16,
    gap: 12,
  },
  statBox: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    gap: 4,
  },
  statCount: {
    fontSize: 18,
  },
  statLabel: {
    fontSize: 11,
    letterSpacing: 0.5,
  },
});
