import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader } from "../../src/components/CommonComponents";

export default function PaymentProcessingScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [polling, setPolling] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("PROCESSING");

  useEffect(() => {
    if (!isAuthenticated) { router.replace("/(auth)/login"); return; }

    const pollInterval = setInterval(async () => {
      try {
        const token = await internshipAuthService.getToken();
        if (token) attachInternshipAuthToken(token);
        const res = await internshipApiClient.get("/internship/payments");
        const payments = res.data.data || [];
        const latest = payments.find((p: any) => p.status !== "PENDING") || payments[0];
        if (latest) {
          setPaymentStatus(latest.status);
          if (latest.status === "SUCCESSFUL") {
            clearInterval(pollInterval);
            router.replace("/(main)/payment/success");
          } else if (latest.status === "FAILED") {
            clearInterval(pollInterval);
            router.replace("/(main)/payment/failed");
          }
        }
      } catch { /* ignore */ }
    }, 3000);

    const timeout = setTimeout(() => {
      clearInterval(pollInterval);
    }, 60000);

    return () => { clearInterval(pollInterval); clearTimeout(timeout); };
  }, [isAuthenticated, router]);

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.icon}>📱</Text>
          <Text style={styles.title}>Waiting for Payment...</Text>
          <Text style={styles.subtitle}>Please check your phone for the M-Pesa prompt and enter your PIN to complete the payment.</Text>
          <View style={styles.statusContainer}>
            <View style={[styles.statusDot, paymentStatus === "SUCCESSFUL" && styles.statusDotSuccess]} />
            <Text style={styles.statusText}>
              {paymentStatus === "PROCESSING" ? "Processing" : paymentStatus === "SUCCESSFUL" ? "Payment Successful" : "Payment Failed"}
            </Text>
          </View>
          <TouchableOpacity style={styles.cancelButton} onPress={() => router.replace("/(main)/payment")}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background, justifyContent: "center" },
  content: { paddingHorizontal: spacing.lg, alignItems: "center" },
  icon: { fontSize: 64, marginBottom: spacing.lg },
  title: { fontSize: fontSizes["2xl"], fontWeight: fontWeights.bold, color: colors.text, marginBottom: spacing.md },
  subtitle: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: "center", marginBottom: spacing.xl },
  statusContainer: { flexDirection: "row", alignItems: "center", marginBottom: spacing.xl },
  statusDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.warning, marginRight: spacing.sm },
  statusDotSuccess: { backgroundColor: colors.success },
  statusText: { fontSize: fontSizes.md, color: colors.text },
  cancelButton: { backgroundColor: colors.surface, borderRadius: 12, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderWidth: 1, borderColor: colors.border },
  cancelText: { color: colors.text, fontSize: fontSizes.md },
});
