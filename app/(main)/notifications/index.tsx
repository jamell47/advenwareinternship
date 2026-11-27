import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState, EmptyState } from "../../src/components/CommonComponents";

export default function NotificationsScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const loadData = useCallback(async () => {
    if (!isAuthenticated) { router.replace("/(auth)/login"); return; }
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      const [listRes, countRes] = await Promise.all([
        internshipApiClient.get("/notifications?limit=20"),
        internshipApiClient.get("/notifications/unread-count"),
      ]);
      setNotifications(listRes.data.data?.data || listRes.data.data || []);
      setUnreadCount(countRes.data.data?.count || 0);
    } catch (e: any) {
      console.error("Notifications error:", e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAuthenticated, router]);

  useEffect(() => { loadData(); }, [loadData]);

  const onRefresh = () => { setRefreshing(true); loadData(); };

  const handleNotificationPress = (n: any) => {
    if (!n.isRead) {
      internshipApiClient.patch(`/notifications/${n.id}/read`).catch(() => {});
    }
    router.push("/(main)/notifications", { notificationId: n.id });
  };

  if (!isAuthenticated) return null;

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColors={colors.primary} />}>
          <ScreenHeader title="Notifications" />
          {unreadCount > 0 ? <Text style={styles.unread}>{unreadCount} unread</Text> : null}
          {loading ? <LoadingState /> : notifications.length === 0 ? (
            <EmptyState title="No notifications" message="You're all caught up" />
          ) : (
            notifications.map((n) => (
              <TouchableOpacity key={n.id} style={[styles.card, !n.isRead && styles.unreadCard]} onPress={() => handleNotificationPress(n)}>
                <View style={styles.cardHeader}>
                  <Text style={styles.title}>{n.title}</Text>
                  {!n.isRead ? <View style={styles.unreadDot} /> : null}
                </View>
                <Text style={styles.message} numberOfLines={2}>{n.message}</Text>
                <Text style={styles.date}>{new Date(n.createdAt).toLocaleDateString()}</Text>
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
  unread: { fontSize: fontSizes.sm, color: colors.primary, marginBottom: spacing.md, fontWeight: fontWeights.semibold },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.md },
  unreadCard: { borderLeftWidth: 3, borderLeftColor: colors.primary },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.xs },
  title: { fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.text, flex: 1 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary, marginLeft: spacing.sm },
  message: { fontSize: fontSizes.sm, color: colors.textSecondary, marginTop: spacing.xs },
  date: { fontSize: fontSizes.xs, color: colors.textMuted, marginTop: spacing.xs },
});
