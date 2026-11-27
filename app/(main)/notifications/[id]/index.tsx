import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { ScreenHeader } from "../../src/components/CommonComponents";

export default function NotificationDetailScreen() {
  const router = useRouter();

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <View style={styles.container}>
        <ScreenHeader title="Notification" />
        <View style={styles.card}>
          <Text style={styles.title}>Application Status Updated</Text>
          <Text style={styles.message}>Your internship application has been reviewed and is now under review.</Text>
          <Text style={styles.date}>Sep 15, 2026</Text>
        </View>
        <TouchableOpacity style={styles.backButton} onPress={() => router.goBack()}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.lg },
  title: { fontSize: fontSizes.lg, fontWeight: fontWeights.bold, color: colors.text, marginBottom: spacing.sm },
  message: { fontSize: fontSizes.md, color: colors.textSecondary, lineHeight: 22 },
  date: { fontSize: fontSizes.sm, color: colors.textMuted, marginTop: spacing.md },
  backButton: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.md, alignItems: "center" },
  backButtonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
