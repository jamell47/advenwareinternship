import React, { useState, useEffect, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography, fontSizes, fontWeights, borderRadius, shadows } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { ScreenHeader, LoadingState } from "../../src/components/CommonComponents";
import { ACLInput } from "../../src/components/ACLInput";

const applicationSchema = z.object({
  firstName: z.string().min(2, "First name required"),
  lastName: z.string().min(2, "Last name required"),
  email: z.string().email("Invalid email"),
  phoneNumber: z.string().min(10, "Phone required"),
  institution: z.string().min(2, "Institution required"),
  course: z.string().min(2, "Course required"),
  preferredLocation: z.string().optional(),
  preferredField: z.string().optional(),
  preferredOrganization: z.string().optional(),
  preferredDuration: z.string().optional(),
});

export default function ApplicationFormScreen() {
  const router = useRouter();
  const { opportunityId } = useLocalSearchParams();
  const { isAuthenticated, user } = useInternshipAuth();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [opportunity, setOpportunity] = useState<any>(null);

  const { control, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      phoneNumber: user?.phoneNumber || "",
      institution: "",
      course: "",
      preferredLocation: "",
      preferredField: "",
      preferredOrganization: "",
      preferredDuration: "",
    },
  });

  useEffect(() => {
    if (opportunityId) {
      internshipAuthService.getToken().then(async (token) => {
        if (token) attachInternshipAuthToken(token);
        try {
          const res = await internshipApiClient.get(`/internship/opportunities/${opportunityId}`);
          setOpportunity(res.data.data);
        } catch { /* ignore */ }
      });
    }
  }, [opportunityId]);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const token = await internshipAuthService.getToken();
      if (token) attachInternshipAuthToken(token);
      await internshipApiClient.post("/internship/applications", {
        opportunityId,
        details: {
          personalInfo: { firstName: data.firstName, lastName: data.lastName, email: data.email, phoneNumber: data.phoneNumber },
          academicInfo: { institution: data.institution, course: data.course },
          preferences: { location: data.preferredLocation, field: data.preferredField, organization: data.preferredOrganization, duration: data.preferredDuration },
        },
      });
      Alert.alert("Success", "Application submitted successfully!", [
        { text: "OK", onPress: () => router.replace("/(main)/application/submitted") },
      ]);
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Failed to submit application");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) return null;

  const fieldsPerStep = [
    ["firstName", "lastName", "email", "phoneNumber"],
    ["institution", "course", "preferredField", "preferredLocation"],
    ["preferredOrganization", "preferredDuration"],
  ];

  const currentFields = fieldsPerStep[step - 1] || [];

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="always">
          <ScreenHeader title={step === 1 ? "Personal Information" : step === 2 ? "Academic Info" : "Preferences"} />
          <View style={styles.stepIndicator}>
            {[1, 2, 3].map((s) => (
              <View key={s} style={[styles.stepDot, s === step && styles.stepDotActive]} />
            ))}
          </View>
          {currentFields.map((field) => {
            const fieldMap: Record<string, { label: string; icon: string; keyboard?: string }> = {
              firstName: { label: "First Name", icon: "person-outline" },
              lastName: { label: "Last Name", icon: "person-outline" },
              email: { label: "Email", icon: "mail-outline", keyboard: "email-address" },
              phoneNumber: { label: "Phone", icon: "call-outline", keyboard: "phone-pad" },
              institution: { label: "Institution", icon: "school-outline" },
              course: { label: "Course", icon: "book-outline" },
              preferredField: { label: "Preferred Field", icon: "bulb-outline" },
              preferredLocation: { label: "Preferred Location", icon: "location-outline" },
              preferredOrganization: { label: "Preferred Organization", icon: "building-outline" },
              preferredDuration: { label: "Preferred Duration", icon: "time-outline" },
            };
            const f = fieldMap[field] || { label: field, icon: "information-outline" };
            return (
              <Controller
                key={field}
                control={control}
                name={field as any}
                render={({ field: { onChange, value } }) => (
                  <Input
                    label={f.label}
                    placeholder={`Enter ${f.label.toLowerCase()}`}
                    value={value}
                    onChangeText={onChange}
                    error={errors[field as any]?.message}
                    icon={<Ionicons name={f.icon as any} size={20} color={colors.primary} />}
                    keyboardType={f.keyboard as any}
                    style={styles.input}
                  />
                )}
              />
            );
          })}
          <View style={styles.buttonRow}>
            {step > 1 ? (
              <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => setStep(step - 1)}>
                <Text style={styles.secondaryButtonText}>Previous</Text>
              </TouchableOpacity>
            ) : <View />}
            {step < 3 ? (
              <TouchableOpacity style={styles.button} onPress={() => setStep(step + 1)}>
                <Text style={styles.buttonText}>Next</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? "Submitting..." : "Submit"}</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing["2xl"], paddingBottom: spacing.xl },
  stepIndicator: { flexDirection: "row", justifyContent: "center", gap: spacing.sm, marginBottom: spacing.lg },
  stepDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.border },
  stepDotActive: { backgroundColor: colors.primary },
  input: { marginBottom: spacing.md },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", marginTop: spacing.lg },
  button: { backgroundColor: colors.primary, borderRadius: borderRadius.md, paddingVertical: spacing.md, paddingHorizontal: spacing.xl, alignItems: "center", minWidth: 120 },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
  secondaryButton: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  secondaryButtonText: { color: colors.text },
});
