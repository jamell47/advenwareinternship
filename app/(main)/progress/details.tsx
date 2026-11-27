import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState } from "../../src/components/CommonComponents";

const stages = [
  { key: "Application", description: "Submit your internship application", detail: "Draft" },
  { key: "Approval", description: "Application under review", detail: "In Progress" },
  { key: "Placement", description: "Matched with an organization", detail: "Pending" },
  { key: "Attachment", description: "Attachment phase started", detail: "Pending" },
  { key: "Completion", description: "Internship completed successfully", detail: "Pending" },
];

export default function ProgressDetailsScreen() {
  const router = useRouter();
  const { user } = useInternshipAuth();
  const [progress, setProgress] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadProgress = async () => {
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      const res = await internshipApiClient.get("/internship/applications");
      const apps = res.data.data?.data || [];
      if (apps.length > 0) {
        const app = apps[0];
        setProgress({ status: app.status, applicationNumber: app.applicationNumber, date: app.createdAt });
      }
    } catch { /* ignore */ }
    setLoading(false);
  };

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title="Progress Details" />
          {loading ? <LoadingState /> : progress ? (
            <>
              <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>Application Number</Text>
                <Text style={styles.infoValue}>{progress.applicationNumber || "N/A"}</Text>
                <Text style={styles.infoLabel}>Current Status</Text>
                <Text style={[styles.infoValue, { color: colors.warning }]}>{progress.status || "PENDING"}</Text>
              </View>
              {stages.map((stage, index) => (
                <View key={stage.key} style={styles.stageCard}>
                  <View style={styles.stageHeader}>
                    <Text style={[styles.stageNumber, styles.stageNumberActive]}>{index + 1}</Text>
                    <Text style={styles.stageTitle}>{stage.key}</Text>
                  </View>
                  <Text style={styles.stageDescription}>{stage.description}</Text>
                  <Text style={styles.stageDetail}>Status: {stage.detail}</Text>
                </View>
              ))}
            </>
          ) : (
            <Text style={styles.noData}>No progress data available</Text>
          )}
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  infoCard: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.lg },
  infoLabel: { fontSize: fontSizes.sm, color: colors.textSecondary, marginTop: spacing.sm },
  infoValue: { fontSize: fontSizes.lg, fontWeight: fontWeights.bold, color: colors.text },
  stageCard: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.md },
  stageHeader: { flexDirection: "row", alignItems: "center", marginBottom: spacing.sm },
  stageNumber: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primaryLight, color: colors.primary, fontSize: fontSizes.md, fontWeight: fontWeights.bold, textAlign: "center", textAlignVertical: "center", marginRight: spacing.md },
  stageNumberActive: { backgroundColor: colors.primary, color: colors.neutrals.white },
  stageTitle: { fontSize: fontSizes.md, fontWeight: fontWeights.bold, color: colors.text },
  stageDescription: { fontSize: fontSizes.md, color: colors.textSecondary, marginTop: spacing.xs },
  stageDetail: { fontSize: fontSizes.sm, color: colors.textMuted, marginTop: spacing.xs },
  noData: { textAlign: "center", color: colors.textMuted, marginTop: spacing.xl },
});
