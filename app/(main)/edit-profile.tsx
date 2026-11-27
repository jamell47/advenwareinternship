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

const profileSchema = z.object({
  firstName: z.string().min(2, "First name required"),
  lastName: z.string().min(2, "Last name required"),
  phoneNumber: z.string().min(10, "Phone required"),
  institution: z.string().optional(),
  course: z.string().optional(),
});

export default function EditProfileScreen() {
  const router = useRouter();
  const { user, refreshUser } = useInternshipAuth();
  const [saving, setSaving] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      phoneNumber: user?.phoneNumber || "",
      institution: user?.studentProfile?.institution || "",
      course: user?.studentProfile?.course || "",
    },
  });

  const onSubmit = async (data: any) => {
    setSaving(true);
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      await internshipApiClient.patch("/students/me", data);
      await refreshUser();
      Alert.alert("Success", "Profile updated successfully");
      router.goBack();
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="always">
          <ScreenHeader title="Edit Profile" />
          <Controller control={control} name="firstName" render={({ field: { onChange, value } }) => (
            <ACLInput label="First Name" value={value} onChangeText={onChange} error={errors.firstName?.message} icon={<Ionicons name="person-outline" size={20} color={colors.primary} />} style={styles.input} />
          )} />
          <Controller control={control} name="lastName" render={({ field: { onChange, value } }) => (
            <ACLInput label="Last Name" value={value} onChangeText={onChange} error={errors.lastName?.message} icon={<Ionicons name="person-outline" size={20} color={colors.primary} />} style={styles.input} />
          )} />
          <Controller control={control} name="phoneNumber" render={({ field: { onChange, value } }) => (
            <ACLInput label="Phone Number" value={value} onChangeText={onChange} error={errors.phoneNumber?.message} icon={<Ionicons name="call-outline" size={20} color={colors.primary} />} keyboardType="phone-pad" style={styles.input} />
          )} />
          <Controller control={control} name="institution" render={({ field: { onChange, value } }) => (
            <ACLInput label="Institution" value={value} onChangeText={onChange} icon={<Ionicons name="school-outline" size={20} color={colors.primary} />} style={styles.input} />
          )} />
          <Controller control={control} name="course" render={({ field: { onChange, value } }) => (
            <ACLInput label="Course" value={value} onChangeText={onChange} icon={<Ionicons name="book-outline" size={20} color={colors.primary} />} style={styles.input} />
          )} />
          <TouchableOpacity style={[styles.button, saving && { opacity: 0.5 }]} onPress={handleSubmit(onSubmit)} disabled={saving}>
            <Text style={styles.buttonText}>{saving ? "Saving..." : "Save Changes"}</Text>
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
