import React, { useCallback } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from "react-native";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";

const LETTERS = [
  "#",
  "A","B","C","D","E","F","G","H","I","J","K","L","M",
  "N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
];

interface Props {
  onLetterPress: (letter: string) => void;
  availableLetters?: Set<string>;
}

export default function AlphaIndex({ onLetterPress, availableLetters }: Props) {
  const colors = useColors();

  const handlePress = useCallback((letter: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onLetterPress(letter);
  }, [onLetterPress]);

  return (
    <View style={styles.container} pointerEvents="box-none">
      {LETTERS.map((letter) => {
        const available = !availableLetters || availableLetters.has(letter);
        return (
          <TouchableOpacity
            key={letter}
            onPress={() => available && handlePress(letter)}
            style={styles.letterBtn}
            hitSlop={{ top: 1, bottom: 1, left: 4, right: 4 }}
          >
            <Text
              style={[
                styles.letter,
                {
                  color: available ? colors.primary : colors.border,
                  fontFamily: "Inter_600SemiBold",
                },
              ]}
            >
              {letter}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 2,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
    paddingVertical: 4,
    gap: 1,
  },
  letterBtn: {
    width: 20,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  letter: {
    fontSize: 11,
    letterSpacing: -0.5,
  },
});
