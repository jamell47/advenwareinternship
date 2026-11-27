import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState, StatusBadge } from "../../src/components/CommonComponents";

export default function ProgressScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const token = await internshipAuthService.getToken();
        if (token) attachInternshipAuthToken(token);
        const res = await internshipApiClient.get("/internship/applications");
        const apps = res.data.data?.data || res.data.data || [];
        if (apps.length > 0) {
          const app = apps[0];
          const status = app.status || "PENDING";
          const progressMap: Record<string, number> = {
            PENDING: 10, DRAFT: 15, UNDER_REVIEW: 30, SEARCHING: 35,
            MATCHED: 50, APPROVED: 60, PLACEMENT_CONFIRMED: 75,
            CONFIRMED: 75, ACTIVE: 80, COMPLETED: 100,
          };
          setProgress({
            application: Math.min((progressMap[status] || 10), 25),
            approval: Math.min((progressMap[status] || 10), 60),
            placement: Math.min((progressMap[status] || 10), 80),
            attachment: Math.min((progressMap[status] || 10), 90),
            completion: Math.min((progressMap[status] || 10), 100),
            currentStage: status,
          });
        }
      } catch { /* ignore */ }
      setLoading(false);
    };
    load();
  }, []);

  if (!isAuthenticated) return null;

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title="Progress" />
          {loading ? <LoadingState /> : progress ? (
            <>
              {[{ key: "Application", value: progress.application },
                { key: "Approval", value: progress.approval },
                { key: "Placement", value: progress.placement },
                { key: "Attachment", value: progress.attachment },
                { key: "Completion", value: progress.completion }].map((item) => (
                <View key={item.key} style={styles.progressCard}>
                  <View style={styles.progressHeader}>
                    <Text style={styles.progressLabel}>{item.key}</Text>
                    <Text style={styles.progressValue}>{item.value}%</Text>
                  </View>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${item.value}%` }]} />
                  </View>
                </View>
              ))}
              <TouchableOpacity style={styles.detailsButton} onPress={() => router.push("/(main)/progress/details")}>
                <Text style={styles.detailsButtonText}>View Details</Text>
              </TouchableOpacity>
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
  progressCard: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.md },
  progressHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: spacing.sm },
  progressLabel: { fontSize: fontSizes.md, color: colors.textSecondary },
  progressValue: { fontSize: fontSizes.md, color: colors.text, fontWeight: fontWeights.semibold },
  progressBar: { height: 8, backgroundColor: colors.divider, borderRadius: 4 },
  progressFill: { height: 8, backgroundColor: colors.primary, borderRadius: 4 },
  detailsButton: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center", marginTop: spacing.lg },
  detailsButtonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
  noData: { textAlign: "center", color: colors.textMuted, marginTop: spacing.xl },
});
