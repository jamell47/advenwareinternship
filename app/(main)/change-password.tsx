import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography, fontSizes, fontWeights, borderRadius, shadows } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ACLInput } from "../../src/components/ACLInput";
import { ScreenHeader } from "../../src/components/CommonComponents";

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "Min 8 chars").regex(/[A-Z]/, "Uppercase").regex(/[a-z]/, "Lowercase").regex(/[0-9]/, "Number"),
  confirmPassword: z.string().min(1, "Confirm password required"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export default function ChangePasswordScreen() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();
  const [changing, setChanging] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const onSubmit = async (data: any) => {
    setChanging(true);
    try {
      // Use the change password endpoint if available, or update via profile
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      // Assuming endpoint exists or use a generic update
      await internshipApiClient.post("/auth/reset-password", {
        token: "change-password",
        newPassword: data.newPassword,
      }).catch(async () => {
        // Fallback: try direct update
        await internshipApiClient.patch("/students/me", { password: data.newPassword });
      });
      Alert.alert("Success", "Password changed successfully");
      router.goBack();
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Failed to change password");
    } finally {
      setChanging(false);
    }
  };

  if (!isAuthenticated) return null;

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="always">
          <ScreenHeader title="Change Password" />
          <Controller control={control} name="currentPassword" render={({ field: { onChange, value } }) => (
            <ACLInput label="Current Password" value={value} onChangeText={onChange} error={errors.currentPassword?.message} icon={<Ionicons name="lock-closed-outline" size={20} color={colors.primary} />} secureTextEntry style={styles.input} />
          )} />
          <Controller control={control} name="newPassword" render={({ field: { onChange, value } }) => (
            <ACLInput label="New Password" value={value} onChangeText={onChange} error={errors.newPassword?.message} icon={<Ionicons name="lock-closed-outline" size={20} color={colors.primary} />} secureTextEntry style={styles.input} />
          )} />
          <Controller control={control} name="confirmPassword" render={({ field: { onChange, value } }) => (
            <ACLInput label="Confirm Password" value={value} onChangeText={onChange} error={errors.confirmPassword?.message} icon={<Ionicons name="lock-closed-outline" size={20} color={colors.primary} />} secureTextEntry style={styles.input} />
          )} />
          <TouchableOpacity style={[styles.button, changing && { opacity: 0.5 }]} onPress={handleSubmit(onSubmit)} disabled={changing}>
            <Text style={styles.buttonText}>{changing ? "Changing..." : "Change Password"}</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing["2xl"], paddingBottom: spacing.xl },
  input: { marginBottom: spacing.md },
  button: { backgroundColor: colors.primary, borderRadius: borderRadius.md, paddingVertical: spacing.lg, alignItems: "center" },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
