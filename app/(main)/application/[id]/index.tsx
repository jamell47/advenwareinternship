import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader } from "../../src/components/CommonComponents";

const stages = [
  { key: "submitted", label: "Application Submitted" },
  { key: "under_review", label: "Under Review" },
  { key: "approved", label: "Approved" },
  { key: "placement", label: "Placement" },
  { key: "attachment", label: "Attachment Started" },
  { key: "completed", label: "Completed" },
];

export default function ApplicationStatusScreen() {
  const router = useRouter();
  const { applicationId } = useLocalSearchParams();
  const { isAuthenticated } = useInternshipAuth();
  const [application, setApplication] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const token = await internshipAuthService.getToken();
        if (token) attachInternshipAuthToken(token);
        const res = await internshipApiClient.get(`/internship/applications/${applicationId}`);
        setApplication(res.data.data);
      } catch { /* ignore */ }
      setLoading(false);
    };
    load();
  }, [applicationId]);

  if (!isAuthenticated) return null;
  if (loading || !application) {
    return <View style={styles.center}><Text style={styles.loading}>Loading...</Text></View>;
  }

  const currentStage = stages.findIndex((s) => s.key === application.status?.toLowerCase()?.replace(" ", "_")) >= 0
    ? stages.findIndex((s) => s.key === application.status?.toLowerCase()?.replace(" ", "_"))
    : 0;

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title="Application Status" />
          <View style={styles.card}>
            <Text style={styles.number}>Application: {application.applicationNumber || application.id?.slice(0, 8)?.toUpperCase()}</Text>
            <Text style={styles.org}>{application.opportunity?.organization || "TBD"}</Text>
            <Text style={styles.title}>{application.opportunity?.title || "Internship"}</Text>
          </View>
          <ScreenHeader title="Timeline" />
          <View style={styles.timeline}>
            {stages.map((stage, index) => {
              const completed = index <= currentStage;
              const current = index === currentStage;
              return (
                <View key={stage.key} style={styles.timelineItem}>
                  <View style={[styles.dot, completed ? styles.dotActive : {}, current ? styles.dotCurrent : {}]} />
                  <View style={styles.timelineContent}>
                    <Text style={[styles.timelineLabel, completed ? styles.timelineLabelActive : {}]}>{stage.label}</Text>
                    {completed ? <Text style={styles.timelineDate}>Complete</Text> : null}
                  </View>
                </View>
              );
            })}
          </View>
          <TouchableOpacity style={styles.button} onPress={() => router.push("/(main)/payment")}>
            <Text style={styles.buttonText}>Pay KSh 3,000</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loading: { color: colors.textMuted },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.lg },
  number: { fontSize: fontSizes.sm, color: colors.textMuted },
  org: { fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.primary },
  title: { fontSize: fontSizes.lg, fontWeight: fontWeights.bold, color: colors.text, marginTop: spacing.xs },
  timeline: { marginBottom: spacing.xl },
  timelineItem: { flexDirection: "row", alignItems: "center", marginBottom: spacing.lg },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: colors.border, marginRight: spacing.md },
  dotActive: { backgroundColor: colors.success, borderColor: colors.success },
  dotCurrent: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
  timelineContent: { flex: 1 },
  timelineLabel: { fontSize: fontSizes.md, color: colors.textMuted },
  timelineLabelActive: { color: colors.text, fontWeight: fontWeights.semibold },
  timelineDate: { fontSize: fontSizes.sm, color: colors.success },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center" },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
