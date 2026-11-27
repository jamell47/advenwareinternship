import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState, StatusBadge } from "../../src/components/CommonComponents";

export default function OpportunityDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { isAuthenticated } = useInternshipAuth();
  const [loading, setLoading] = useState(true);
  const [opportunity, setOpportunity] = useState<any>(null);
  const [applied, setApplied] = useState(false);

  const loadData = async () => {
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      const res = await internshipApiClient.get(`/internship/opportunities/${id}`);
      setOpportunity(res.data.data);
    } catch (e) {
      Alert.alert("Error", "Failed to load opportunity details");
    } finally {
      setLoading(false);
    }
  };

  const checkApplied = async () => {
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      const res = await internshipApiClient.get("/internship/applications");
      const apps = res.data.data?.data || res.data.data || [];
      setApplied(apps.some((a: any) => a.opportunityId === id));
    } catch { /* ignore */ }
  };

  useEffect(() => { loadData(); checkApplied(); }, [id]);

  if (!isAuthenticated) return null;

  if (loading || !opportunity) return <View style={styles.center}><Text style={styles.loading}>Loading...</Text></View>;

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title={opportunity.title} />
          <View style={styles.card}>
            <Text style={styles.org}>{opportunity.organization}</Text>
            <View style={styles.tagRow}>
              <Text style={styles.tag}>{opportunity.field}</Text>
              <Text style={styles.tag}>📍 {opportunity.location}</Text>
            </View>
            <StatusBadge status={opportunity.status || "PUBLISHED"} />
          </View>
          {opportunity.description ? <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.text}>{opportunity.description}</Text>
          </View> : null}
          {opportunity.requirements ? <View style={styles.section}>
            <Text style={styles.sectionTitle}>Requirements</Text>
            <Text style={styles.text}>{opportunity.requirements}</Text>
          </View> : null}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Details</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Duration</Text>
              <Text style={styles.detailValue}>{opportunity.duration || "TBD"}</Text>
            </View>
            {opportunity.deadline ? (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Deadline</Text>
                <Text style={styles.detailValue}>{new Date(opportunity.deadline).toLocaleDateString()}</Text>
              </View>
            ) : null}
            {opportunity.positions ? (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Positions</Text>
                <Text style={styles.detailValue}>{opportunity.positions}</Text>
              </View>
            ) : null}
          </View>
          {applied ? (
            <View style={styles.appliedContainer}>
              <Text style={styles.appliedText}>✓ Already Applied</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.applyButton}
              onPress={() => router.push("/(main)/application/form", { opportunityId: id })}
            >
              <Text style={styles.applyButtonText}>Apply Now</Text>
            </TouchableOpacity>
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
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loading: { color: colors.textMuted, fontSize: fontSizes.md },
  card: { backgroundColor: colors.surface, borderRadius: borderRadius.md, padding: spacing.lg, marginBottom: spacing.lg },
  org: { fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.primary, marginBottom: spacing.sm },
  tagRow: { flexDirection: "row", gap: spacing.md, marginBottom: spacing.sm },
  tag: { fontSize: fontSizes.sm, color: colors.textMuted },
  section: { backgroundColor: colors.surface, borderRadius: borderRadius.md, padding: spacing.lg, marginBottom: spacing.md },
  sectionTitle: { fontSize: fontSizes.md, fontWeight: fontWeights.bold, color: colors.primary, marginBottom: spacing.sm },
  text: { fontSize: fontSizes.md, color: colors.text, lineHeight: 22 },
  detailRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.divider },
  detailLabel: { fontSize: fontSizes.md, color: colors.textSecondary },
  detailValue: { fontSize: fontSizes.md, color: colors.text, fontWeight: fontWeights.semibold },
  applyButton: { backgroundColor: colors.primary, borderRadius: borderRadius.md, paddingVertical: spacing.lg, alignItems: "center", marginTop: spacing.lg },
  applyButtonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
  appliedContainer: { backgroundColor: colors.successLight, borderRadius: borderRadius.md, paddingVertical: spacing.lg, alignItems: "center", marginTop: spacing.lg },
  appliedText: { color: colors.success, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
