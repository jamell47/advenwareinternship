import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader } from "../../src/components/CommonComponents";

export default function SupportScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [support, setSupport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await internshipApiClient.get("/support");
        setSupport(res.data.data);
      } catch { /* ignore */ }
      setLoading(false);
    };
    load();
  }, []);

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title="Support" />
          {loading ? (
            <Text style={styles.loading}>Loading support info...</Text>
          ) : support ? (
            <>
              {support.whatsappNumber ? (
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>WhatsApp</Text>
                  <Text style={styles.infoValue}>{support.whatsappNumber}</Text>
                </View>
              ) : null}
              {support.supportEmail ? (
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Email</Text>
                  <Text style={styles.infoValue}>{support.supportEmail}</Text>
                </View>
              ) : null}
              <TouchableOpacity style={styles.faqButton} onPress={() => { /* FAQ modal */ }}>
                <Text style={styles.faqButtonText}>Frequently Asked Questions</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => router.push("/(main)/chatbot")}>
                <Text style={styles.buttonText}>Chat with Support</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.secondaryButton} onPress={() => { /* Contact form */ }}>
                <Text style={styles.secondaryButtonText}>Contact Support</Text>
              </TouchableOpacity>
            </>
          ) : (
            <Text style={styles.noData}>Support information loading...</Text>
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
  loading: { textAlign: "center", color: colors.textMuted, marginTop: spacing.xl },
  infoRow: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.md, marginBottom: spacing.md, flexDirection: "row", justifyContent: "space-between" },
  infoLabel: { fontSize: fontSizes.md, color: colors.textSecondary },
  infoValue: { fontSize: fontSizes.md, color: colors.text, fontWeight: fontWeights.semibold },
  faqButton: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.md, alignItems: "center" },
  faqButtonText: { fontSize: fontSizes.md, color: colors.primary, fontWeight: fontWeights.semibold },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center", marginBottom: spacing.md },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
  secondaryButton: { backgroundColor: colors.surface, borderRadius: 12, paddingVertical: spacing.md, alignItems: "center", borderWidth: 1, borderColor: colors.border },
  secondaryButtonText: { color: colors.text, fontSize: fontSizes.md },
  noData: { textAlign: "center", color: colors.textMuted, marginTop: spacing.xl },
});
