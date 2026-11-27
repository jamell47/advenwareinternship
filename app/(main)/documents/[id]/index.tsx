import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader } from "../../src/components/CommonComponents";

export default function DocumentDetailScreen() {
  const router = useRouter();
  const { docId } = useLocalSearchParams();
  const { isAuthenticated } = useInternshipAuth();
  const [document, setDocument] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const token = await internshipAuthService.getToken();
        if (token) attachInternshipAuthToken(token);
        const res = await internshipApiClient.get(`/documents/${docId}`);
        setDocument(res.data.data);
      } catch { /* ignore */ }
      setLoading(false);
    };
    load();
  }, [docId]);

  if (!isAuthenticated) return null;
  if (loading || !document) return <View style={styles.center}><Text style={styles.loading}>Loading...</Text></View>;

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title={document.fileName || "Document Details"} />
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.label}>Document Type</Text>
              <Text style={styles.value}>{document.type || "Document"}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Status</Text>
              <Text style={[styles.value, { color: document.status === "APPROVED" ? colors.success : document.status === "REJECTED" ? colors.error : colors.warning }]}>{document.status || "PENDING"}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Uploaded</Text>
              <Text style={styles.value}>{new Date(document.uploadedAt).toLocaleDateString()}</Text>
            </View>
            {document.rejectionReason ? (
              <View style={styles.row}>
                <Text style={styles.label}>Reason</Text>
                <Text style={[styles.value, { color: colors.error }]}>{document.rejectionReason}</Text>
              </View>
            ) : null}
          </View>
          <TouchableOpacity style={styles.button} onPress={() => { /* Replace document */ }}>
            <Text style={styles.buttonText}>Replace Document</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => router.goBack()}>
            <Text style={styles.buttonText}>Back</Text>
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
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: spacing.md },
  label: { fontSize: fontSizes.md, color: colors.textSecondary },
  value: { fontSize: fontSizes.md, color: colors.text, fontWeight: fontWeights.semibold, flex: 1, textAlign: "right" },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.md, alignItems: "center", marginBottom: spacing.md },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
