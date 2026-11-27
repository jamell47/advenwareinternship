import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState, EmptyState, StatusBadge } from "../../src/components/CommonComponents";

export default function OpportunitiesScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    if (!isAuthenticated) { router.replace("/(auth)/login"); return; }
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      const where: any = { status: "PUBLISHED" };
      if (search.trim()) {
        where.OR = [
          { title: { contains: search, mode: "insensitive" } },
          { organization: { contains: search, mode: "insensitive" } },
        ];
      }
      const res = await internshipApiClient.get(`/internship/opportunities?search=${encodeURIComponent(search)}&limit=20`);
      setOpportunities(res.data.data?.data || res.data.data || []);
      setError("");
    } catch (e: any) {
      setError(e?.response?.data?.message || "Failed to load opportunities");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAuthenticated, search]);

  useEffect(() => { loadData(); }, [loadData]);

  const onRefresh = () => { setRefreshing(true); loadData(); };

  if (!isAuthenticated) return null;

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColors={colors.primary} />}>
          <ScreenHeader title="Internship Opportunities" subtitle="Browse available internships" />
          <View style={styles.searchContainer}>
            <TouchableOpacity style={styles.searchInput} onPress={() => {}}>
              <Text style={search ? styles.searchText : styles.searchPlaceholder}>Search by organization or field...</Text>
            </TouchableOpacity>
          </View>
          {loading ? <LoadingState /> : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity style={styles.retryButton} onPress={loadData}>
                <Text style={styles.retryText}>Try Again</Text>
              </TouchableOpacity>
            </View>
          ) : opportunities.length === 0 ? (
            <EmptyState title="No opportunities found" message={search ? "Try a different search term" : "Check back soon for new opportunities"} />
          ) : (
            opportunities.map((opp) => (
              <TouchableOpacity key={opp.id} style={styles.card} onPress={() => router.push(`/(main)/opportunity/${opp.id}`)}>
                <View style={styles.cardHeader}>
                  <Text style={styles.orgName} numberOfLines={1}>{opp.organization}</Text>
                  <StatusBadge status={opp.status || "PUBLISHED"} />
                </View>
                <Text style={styles.title} numberOfLines={2}>{opp.title}</Text>
                <View style={styles.metaRow}>
                  <Text style={styles.meta}>📍 {opp.location}</Text>
                  <Text style={styles.meta}>💼 {opp.field}</Text>
                </View>
                {opp.deadline ? <Text style={styles.deadline}>Deadline: {new Date(opp.deadline).toLocaleDateString()}</Text> : null}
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
  searchContainer: { marginBottom: spacing.md },
  searchInput: { backgroundColor: colors.surface, borderRadius: borderRadius.full, paddingHorizontal: spacing.lg, height: 44, borderWidth: 1, borderColor: colors.border },
  searchText: { fontSize: fontSizes.md, color: colors.text },
  searchPlaceholder: { fontSize: fontSizes.md, color: colors.textMuted },
  card: { backgroundColor: colors.surface, borderRadius: borderRadius.md, padding: spacing.lg, marginBottom: spacing.md },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm },
  orgName: { fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.primary },
  title: { fontSize: fontSizes.lg, fontWeight: fontWeights.bold, color: colors.text, marginBottom: spacing.xs },
  metaRow: { flexDirection: "row", gap: spacing.lg, marginTop: spacing.xs },
  meta: { fontSize: fontSizes.sm, color: colors.textMuted },
  deadline: { fontSize: fontSizes.sm, color: colors.warning, marginTop: spacing.xs },
  errorContainer: { alignItems: "center", paddingVertical: spacing.xl },
  errorText: { color: colors.error, marginBottom: spacing.lg },
  retryButton: { backgroundColor: colors.primary, borderRadius: borderRadius.md, paddingHorizontal: spacing.xl, paddingVertical: spacing.sm },
  retryText: { color: colors.neutrals.white, fontWeight: fontWeights.semibold },
});
