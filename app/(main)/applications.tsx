import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, RefreshControl, Alert } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState, EmptyState, StatusBadge } from "../../src/components/CommonComponents";

export default function ApplicationsScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [applications, setApplications] = useState<any[]>([]);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    if (!isAuthenticated) { router.replace("/(auth)/login"); return; }
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      const res = await internshipApiClient.get("/internship/applications");
      setApplications(res.data.data?.data || res.data.data || []);
      setError("");
    } catch (e: any) {
      setError(e?.response?.data?.message || "Failed to load applications");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAuthenticated, router]);

  useEffect(() => { loadData(); }, [loadData]);

  const onRefresh = () => { setRefreshing(true); loadData(); };

  if (!isAuthenticated) return null;

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColors={colors.primary} />}>
          <ScreenHeader title="My Applications" subtitle="Track your internship applications" />
          {loading ? <LoadingState /> : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity style={styles.retryButton} onPress={loadData}>
                <Text style={styles.retryText}>Try Again</Text>
              </TouchableOpacity>
            </View>
          ) : applications.length === 0 ? (
            <EmptyState title="No applications yet" message="Browse opportunities and apply to get started" action={{ label: "Browse Opportunities", onPress: () => router.push("/(main)/opportunities") }} />
          ) : (
            applications.map((app) => (
              <TouchableOpacity key={app.id} style={styles.card} onPress={() => router.push("/(main)/application/status", { applicationId: app.id })}>
                <View style={styles.cardHeader}>
                  <Text style={styles.orgName} numberOfLines={1}>{app.opportunity?.organization || "TBD"}</Text>
                  <StatusBadge status={app.status || "PENDING"} />
                </View>
                <Text style={styles.title} numberOfLines={1}>{app.opportunity?.title || "Internship"}</Text>
                <View style={styles.metaRow}>
                  <Text style={styles.meta}>Applied: {new Date(app.createdAt).toLocaleDateString()}</Text>
                </View>
              </TouchableOpacity>
            ))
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
  card: { backgroundColor: colors.surface, borderRadius: borderRadius.md, padding: spacing.lg, marginBottom: spacing.md },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm },
  orgName: { fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.primary },
  title: { fontSize: fontSizes.lg, fontWeight: fontWeights.bold, color: colors.text, marginBottom: spacing.xs },
  metaRow: { flexDirection: "row", marginTop: spacing.xs },
  meta: { fontSize: fontSizes.sm, color: colors.textMuted },
  errorContainer: { alignItems: "center", paddingVertical: spacing.xl },
  errorText: { color: colors.error, marginBottom: spacing.lg },
  retryButton: { backgroundColor: colors.primary, borderRadius: borderRadius.md, paddingHorizontal: spacing.xl, paddingVertical: spacing.sm },
  retryText: { color: colors.neutrals.white, fontWeight: fontWeights.semibold },
});
