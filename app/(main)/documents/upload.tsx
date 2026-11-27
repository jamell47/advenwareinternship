import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, RefreshControl, Alert } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState, EmptyState } from "../../src/components/CommonComponents";
import { internshipApiClient as client } from "../../src/services/internshipApiClient";

export default function DocumentUploadScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<any>(null);

  if (!isAuthenticated) return null;

  const handleUpload = async () => {
    if (!selectedFile) {
      Alert.alert("Select a file", "Please select a document to upload");
      return;
    }
    setUploading(true);
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      // In a real app, this would use FormData with a file picker
      const formData = new FormData();
      formData.append("file", selectedFile);
      await client.post("/documents", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      Alert.alert("Success", "Document uploaded successfully");
      router.goBack();
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title="Upload Document" />
          <TouchableOpacity style={styles.uploadZone} onPress={() => { /* File picker */ }}>
            <Text style={styles.uploadIcon}>📄</Text>
            <Text style={styles.uploadText}>Select a file</Text>
            <Text style={styles.uploadHint}>PDF, JPG, PNG up to 10MB</Text>
          </TouchableOpacity>
          {selectedFile ? <Text style={styles.fileName}>{selectedFile.name}</Text> : null}
          <TouchableOpacity
            style={[styles.button, uploading && { opacity: 0.5 }]}
            onPress={handleUpload}
            disabled={uploading}
          >
            <Text style={styles.buttonText}>{uploading ? "Uploading..." : "Upload Document"}</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingTop: spacing["2xl"], paddingBottom: spacing.xl },
  uploadZone: { borderWidth: 2, borderColor: colors.border, borderRadius: 12, padding: spacing.xxl, alignItems: "center", marginBottom: spacing.lg },
  uploadIcon: { fontSize: 48, marginBottom: spacing.md },
  uploadText: { fontSize: fontSizes.lg, color: colors.text, fontWeight: fontWeights.semibold },
  uploadHint: { fontSize: fontSizes.sm, color: colors.textMuted, marginTop: spacing.xs },
  fileName: { fontSize: fontSizes.md, color: colors.primary, marginBottom: spacing.lg },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center" },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
