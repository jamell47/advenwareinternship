import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState, EmptyState, StatusBadge } from "../../src/components/CommonComponents";

export default function DocumentsScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [documents, setDocuments] = useState<any[]>([]);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    if (!isAuthenticated) { router.replace("/(auth)/login"); return; }
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      const res = await internshipApiClient.get("/internship/documents");
      setDocuments(res.data.data?.data || res.data.data || []);
      setError("");
    } catch (e: any) {
      setError(e?.response?.data?.message || "Failed to load documents");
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
          <ScreenHeader title="Documents" subtitle="View and manage your documents" />
          {loading ? <LoadingState /> : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity style={styles.retryButton} onPress={loadData}>
                <Text style={styles.retryText}>Try Again</Text>
              </TouchableOpacity>
            </View>
          ) : documents.length === 0 ? (
            <EmptyState title="No documents" message="Upload your documents to get started" action={{ label: "Upload", onPress: () => router.push("/(main)/documents/upload") }} />
          ) : (
            documents.map((doc) => (
              <TouchableOpacity key={doc.id} style={styles.card} onPress={() => router.push("/(main)/documents", { docId: doc.id })}>
                <View style={styles.cardHeader}>
                  <Text style={styles.docName} numberOfLines={1}>{doc.fileName || doc.type || "Document"}</Text>
                  <StatusBadge status={doc.status || "PENDING_REVIEW"} />
                </View>
                <Text style={styles.meta}>Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}</Text>
              </TouchableOpacity>
            ))
          )}
          <TouchableOpacity style={styles.uploadButton} onPress={() => router.push("/(main)/documents/upload")}>
            <Text style={styles.uploadButtonText}>+ Upload Document</Text>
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
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.md },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.xs },
  docName: { fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.text, flex: 1 },
  meta: { fontSize: fontSizes.sm, color: colors.textMuted, marginTop: spacing.xs },
  uploadButton: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center", marginTop: spacing.lg },
  uploadButtonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
  errorContainer: { alignItems: "center", paddingVertical: spacing.xl },
  errorText: { color: colors.error, marginBottom: spacing.lg },
  retryButton: { backgroundColor: colors.primary, borderRadius: 12, paddingHorizontal: spacing.xl, paddingVertical: spacing.sm },
  retryText: { color: colors.neutrals.white, fontWeight: fontWeights.semibold },
});
