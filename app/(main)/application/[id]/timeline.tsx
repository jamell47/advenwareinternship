import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { ScreenHeader } from "../../src/components/CommonComponents";

const stages = [
  { key: "submitted", label: "Application Submitted" },
  { key: "under_review", label: "Under Review" },
  { key: "approved", label: "Approved" },
  { key: "placement", label: "Placement" },
  { key: "attachment", label: "Attachment Started" },
  { key: "completed", label: "Completed" },
];

export default function ApplicationTimelineScreen() {
  const router = useRouter();

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <View style={styles.container}>
        <ScreenHeader title="Application Timeline" />
        <View style={styles.timeline}>
          {stages.map((stage, index) => {
            const completed = index <= 1;
            const current = index === 1;
            return (
              <View key={stage.key} style={styles.timelineItem}>
                <View style={[styles.connector, index < stages.length - 1 && styles.connectorActive]} />
                <View style={[styles.dot, completed ? styles.dotActive : {}, current ? styles.dotCurrent : {}]} />
                <View style={styles.timelineContent}>
                  <Text style={[styles.timelineLabel, completed ? styles.timelineLabelActive : {}]}>{stage.label}</Text>
                </View>
              </View>
            );
          })}
        </View>
        <TouchableOpacity style={styles.button} onPress={() => router.goBack()}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  timeline: { marginVertical: spacing.lg },
  timelineItem: { flexDirection: "row", alignItems: "center", marginBottom: spacing.xl, position: "relative" },
  connector: { position: "absolute", left: 7, top: 24, width: 2, height: 48, backgroundColor: colors.border },
  connectorActive: { backgroundColor: colors.success },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: colors.border, marginRight: spacing.md, zIndex: 1 },
  dotActive: { backgroundColor: colors.success, borderColor: colors.success },
  dotCurrent: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
  timelineContent: { flex: 1 },
  timelineLabel: { fontSize: fontSizes.md, color: colors.textMuted },
  timelineLabelActive: { color: colors.text, fontWeight: fontWeights.semibold },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center" },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
