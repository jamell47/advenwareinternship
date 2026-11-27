import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { ScreenHeader } from "../../src/components/CommonComponents";

export default function ApplicationSubmittedScreen() {
  const router = useRouter();

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <View style={styles.container}>
        <View style={styles.successIcon}>
          <Text style={styles.checkmark}>✓</Text>
        </View>
        <Text style={styles.title}>Application Submitted</Text>
        <Text style={styles.subtitle}>Your internship application has been submitted successfully.</Text>
        <View style={styles.detailsCard}>
          <Text style={styles.detailRow}>
            <Text style={styles.detailLabel}>Application Number: </Text>
            <Text style={styles.detailValue}>INT-{(Math.random().toString(36).substring(2, 10)).toUpperCase()}</Text>
          </Text>
          <Text style={styles.detailRow}>
            <Text style={styles.detailLabel}>Submitted: </Text>
            <Text style={styles.detailValue}>{new Date().toLocaleDateString()}</Text>
          </Text>
          <Text style={styles.detailRow}>
            <Text style={styles.detailLabel}>Status: </Text>
            <Text style={[styles.detailValue, { color: colors.warning }]}>Under Review</Text>
          </Text>
          <Text style={styles.detailRow}>
            <Text style={styles.detailLabel}>Payment Required: </Text>
            <Text style={styles.detailValue}>KSh 3,000</Text>
          </Text>
        </View>
        <View style={styles.nextSteps}>
          <Text style={styles.nextStepsTitle}>Next Steps</Text>
          <Text style={styles.nextStepItem}>1. Pay the internship fee of KSh 3,000</Text>
          <Text style={styles.nextStepItem}>2. Upload required documents</Text>
          <Text style={styles.nextStepItem}>3. Wait for review notification</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={() => router.replace("/(main)")}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.lg, paddingTop: spacing.xl },
  successIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.successLight, alignItems: "center", justifyContent: "center", alignSelf: "center", marginBottom: spacing.lg },
  checkmark: { fontSize: 40, color: colors.success },
  title: { fontSize: fontSizes["3xl"], fontWeight: fontWeights.bold, color: colors.text, textAlign: "center", marginBottom: spacing.sm },
  subtitle: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: "center", marginBottom: spacing.xl },
  detailsCard: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.lg },
  detailRow: { flexDirection: "row", marginBottom: spacing.sm },
  detailLabel: { fontSize: fontSizes.md, color: colors.textSecondary },
  detailValue: { fontSize: fontSizes.md, color: colors.text, fontWeight: fontWeights.semibold },
  nextSteps: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.xl },
  nextStepsTitle: { fontSize: fontSizes.md, fontWeight: fontWeights.bold, color: colors.primary, marginBottom: spacing.sm },
  nextStepItem: { fontSize: fontSizes.md, color: colors.text, marginBottom: spacing.xs },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center" },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
