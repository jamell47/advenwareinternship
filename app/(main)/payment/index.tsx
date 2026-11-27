import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, RefreshControl, Alert } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState, EmptyState, StatusBadge } from "../../src/components/CommonComponents";

export default function PaymentScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [loading, setLoading] = useState(true);
  const [payments, setPayments] = useState<any[]>([]);
  const [refetching, setRefetching] = useState(false);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    if (!isAuthenticated) { router.replace("/(auth)/login"); return; }
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      const res = await internshipApiClient.get("/internship/payments");
      setPayments(res.data.data || res.data.data || []);
      setError("");
    } catch (e: any) {
      setError(e?.response?.data?.message || "Failed to load payments");
    } finally {
      setLoading(false);
      setRefetching(false);
    }
  }, [isAuthenticated, router]);

  useEffect(() => { loadData(); }, [loadData]);

  const onRefresh = () => { setRefetching(true); loadData(); };

  if (!isAuthenticated) return null;

  const hasPaid = payments.some((p) => p.status === "SUCCESSFUL");

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={refetching} onRefresh={onRefresh} tintColors={colors.primary} />}>
          <ScreenHeader title="Internship Payment" subtitle="KSh 3,000" />
          <View style={styles.feeCard}>
            <Text style={styles.feeLabel}>Internship Application Fee</Text>
            <Text style={styles.feeAmount}>KSh 3,000</Text>
            <Text style={styles.feeNote}>This fee is required for internship processing</Text>
          </View>
          {hasPaid ? (
            <View style={styles.paidContainer}>
              <Text style={styles.paidText}>✓ Payment Completed</Text>
              <Text style={styles.paidDate}>Thank you for your payment</Text>
            </View>
          ) : (
            <>
              <View style={styles.paymentHistory}>
                <Text style={styles.historyTitle}>Payment History</Text>
                {payments.length === 0 ? (
                  <Text style={styles.historyEmpty}>No payments yet</Text>
                ) : (
                  payments.map((p) => (
                    <View key={p.id} style={styles.historyItem}>
                      <Text style={styles.historyAmount}>KSh {p.amount.toLocaleString()}</Text>
                      <StatusBadge status={p.status || "PENDING"} />
                      <Text style={styles.historyDate}>{new Date(p.createdAt).toLocaleDateString()}</Text>
                    </View>
                  ))
                )}
              </View>
              <TouchableOpacity style={styles.button} onPress={() => router.push("/(main)/payment/processing")}>
                <Text style={styles.buttonText}>Pay KSh 3,000</Text>
              </TouchableOpacity>
            </>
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
  feeCard: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.lg, alignItems: "center" },
  feeLabel: { fontSize: fontSizes.md, color: colors.textSecondary },
  feeAmount: { fontSize: fontSizes["4xl"], fontWeight: fontWeights.bold, color: colors.primary, marginVertical: spacing.sm },
  feeNote: { fontSize: fontSizes.sm, color: colors.textMuted },
  paidContainer: { backgroundColor: colors.successLight, borderRadius: 12, padding: spacing.lg, alignItems: "center", marginBottom: spacing.lg },
  paidText: { fontSize: fontSizes.lg, fontWeight: fontWeights.bold, color: colors.success },
  paidDate: { fontSize: fontSizes.md, color: colors.success },
  paymentHistory: { marginBottom: spacing.lg },
  historyTitle: { fontSize: fontSizes.md, fontWeight: fontWeights.bold, color: colors.text, marginBottom: spacing.md },
  historyEmpty: { fontSize: fontSizes.md, color: colors.textMuted },
  historyItem: { backgroundColor: colors.surface, borderRadius: 8, padding: spacing.md, marginBottom: spacing.sm, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  historyAmount: { fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.text },
  historyDate: { fontSize: fontSizes.sm, color: colors.textMuted },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center" },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
