import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights, borderRadius, shadows } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState, EmptyState, StatusBadge } from "../../src/components/CommonComponents";

export default function HomeScreen() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useInternshipAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);

  const loadData = useCallback(async () => {
    if (!isAuthenticated) {
      router.replace("/(auth)/login");
      return;
    }
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);

      const [oppRes, appRes, notifRes] = await Promise.all([
        internshipApiClient.get("/internship/opportunities?limit=3"),
        internshipApiClient.get("/internship/applications"),
        internshipApiClient.get("/notifications?limit=5"),
      ]);
      setOpportunities(oppRes.data.data?.data || oppRes.data.data || []);
      setApplications(appRes.data.data?.data || appRes.data.data || []);
      setNotifications(notifRes.data.data?.data || notifRes.data.data || []);
    } catch (e) {
      console.error("Load data error:", e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const displayName = `${user?.firstName || ""} ${user?.lastName || ""}`.trim() || user?.email || "Student";

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  if (!isAuthenticated) return null;

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColors={colors.primary} />}
        >
          <View style={styles.welcomeSection}>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.name}>{displayName}</Text>
            <Text style={styles.subtitle}>Find your internship opportunity</Text>
          </View>

          <TouchableOpacity style={styles.ctaButton} onPress={() => router.push("/(main)/opportunities")}>
            <Text style={styles.ctaButtonText}>Apply for Internship</Text>
          </TouchableOpacity>

          <ScreenHeader title="My Application" />
          {applications.length > 0 ? (
            <View style={styles.applicationCard}>
              <View style={styles.appRow}>
                <Text style={styles.appLabel}>Status</Text>
                <StatusBadge status={applications[0].status || "PENDING"} />
              </View>
              <Text style={styles.appOrg}>{applications[0].opportunity?.organization || "TBD"}</Text>
              <Text style={styles.appTitle}>{applications[0].opportunity?.title || "Internship"}</Text>
            </View>
          ) : (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>No application yet</Text>
              <Text style={styles.cardSubtitle}>Browse opportunities and apply</Text>
              <TouchableOpacity style={styles.cardButton} onPress={() => router.push("/(main)/opportunities")}>
                <Text style={styles.cardButtonText}>Browse</Text>
              </TouchableOpacity>
            </View>
          )}

          <ScreenHeader title="Quick Actions" />
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickAction} onPress={() => router.push("/(main)/opportunities")}>
              <Text style={styles.quickActionIcon}>💼</Text>
              <Text style={styles.quickActionText}>Find Internship</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction} onPress={() => router.push("/(main)/applications")}>
              <Text style={styles.quickActionIcon}>📋</Text>
              <Text style={styles.quickActionText}>My Application</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction} onPress={() => router.push("/(main)/progress")}>
              <Text style={styles.quickActionIcon}>📈</Text>
              <Text style={styles.quickActionText}>Progress</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction} onPress={() => router.push("/(main)/documents")}>
              <Text style={styles.quickActionIcon}>📄</Text>
              <Text style={styles.quickActionText}>Documents</Text>
            </TouchableOpacity>
          </View>

          <ScreenHeader title="Recommended Opportunities" />
          {opportunities.length > 0 ? (
            opportunities.slice(0, 3).map((opp) => (
              <TouchableOpacity key={opp.id} style={styles.card} onPress={() => router.push(`/(main)/opportunity/${opp.id}`)}>
                <Text style={styles.cardTitle}>{opp.title}</Text>
                <Text style={styles.cardSubtitle}>{opp.organization} · {opp.location}</Text>
              </TouchableOpacity>
            ))
          ) : loading ? (
            <LoadingState />
          ) : (
            <EmptyState title="No opportunities" message="Check back soon for new opportunities" />
          )}

          <ScreenHeader title="Recent Notifications" />
          {notifications.length > 0 ? (
            notifications.slice(0, 3).map((n) => (
              <View key={n.id} style={styles.notificationItem}>
                <Text style={styles.notificationTitle}>{n.title}</Text>
                <Text style={styles.notificationMessage} numberOfLines={2}>{n.message}</Text>
              </View>
            ))
          ) : null}

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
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
  welcomeSection: { marginBottom: spacing.lg },
  greeting: { fontSize: fontSizes.md, color: colors.textSecondary },
  name: { fontSize: fontSizes["3xl"], fontWeight: fontWeights.bold, color: colors.text, marginTop: spacing.xs },
  subtitle: { fontSize: fontSizes.md, color: colors.textMuted, marginTop: spacing.sm },
  ctaButton: { backgroundColor: colors.primary, borderRadius: borderRadius.md, paddingVertical: spacing.lg, alignItems: "center", marginBottom: spacing.lg },
  ctaButtonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
  card: { backgroundColor: colors.surface, borderRadius: borderRadius.md, padding: spacing.lg, marginBottom: spacing.md, ...shadows.sm },
  cardTitle: { fontSize: fontSizes.lg, fontWeight: fontWeights.semibold, color: colors.text },
  cardSubtitle: { fontSize: fontSizes.sm, color: colors.textMuted, marginTop: spacing.xs },
  cardButton: { backgroundColor: colors.primary, borderRadius: borderRadius.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, marginTop: spacing.md, alignSelf: "flex-start" },
  cardButtonText: { color: colors.neutrals.white, fontSize: fontSizes.md },
  applicationCard: { backgroundColor: colors.surface, borderRadius: borderRadius.md, padding: spacing.lg, marginBottom: spacing.md },
  appRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm },
  appLabel: { fontSize: fontSizes.sm, color: colors.textSecondary },
  appOrg: { fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.primary, marginTop: spacing.sm },
  appTitle: { fontSize: fontSizes.md, color: colors.text },
  quickActions: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md, marginBottom: spacing.lg },
  quickAction: { backgroundColor: colors.surface, borderRadius: borderRadius.md, padding: spacing.md, width: "48%", alignItems: "center", ...shadows.sm },
  quickActionIcon: { fontSize: 24, marginBottom: spacing.xs },
  quickActionText: { fontSize: fontSizes.sm, color: colors.text, textAlign: "center" },
  notificationItem: { backgroundColor: colors.surface, borderRadius: borderRadius.md, padding: spacing.md, marginBottom: spacing.sm },
  notificationTitle: { fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.text },
  notificationMessage: { fontSize: fontSizes.sm, color: colors.textSecondary, marginTop: spacing.xs },
  logoutButton: { backgroundColor: colors.errorLight, borderRadius: borderRadius.md, paddingVertical: spacing.md, alignItems: "center", marginTop: spacing.xl },
  logoutText: { color: colors.error, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});

