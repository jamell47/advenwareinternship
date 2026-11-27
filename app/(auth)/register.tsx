import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { colors, spacing, typography, fontSizes, fontWeights, borderRadius, shadows } from "../../src/api/config";
import { ACLButton } from "../../src/components/ACLButton";
import { ACLInput } from "../../src/components/ACLInput";
import { internshipAuthService } from "../../src/services/internshipAuthService";

const registerSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  middleName: z.string().optional(),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 characters").max(20, "Phone too long"),
  email: z.string().email("Invalid email address"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  nationality: z.string().min(2, "Nationality is required"),
  institution: z.string().min(2, "Institution is required"),
  course: z.string().min(2, "Course is required"),
  password: z.string().min(8, "Password must be at least 8 characters").regex(/[A-Z]/, "Must contain uppercase").regex(/[a-z]/, "Must contain lowercase").regex(/[0-9]/, "Must contain a number"),
  confirmPassword: z.string().min(8, "Confirm password is required"),
  termsAccepted: z.boolean().refine((val) => val === true, { message: "You must accept the terms and conditions" }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export default function RegisterScreen() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { control, handleSubmit, formState: { errors }, watch } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "", middleName: "", lastName: "", phoneNumber: "", email: "",
      dateOfBirth: "", nationality: "", institution: "", course: "",
      password: "", confirmPassword: "", termsAccepted: false,
    },
  });

  const termsAccepted = watch("termsAccepted");

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await internshipAuthService.getToken();
        if (token) router.replace("/(main)");
      } catch { /* not authenticated */ }
    };
    checkAuth();
  }, [router]);

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      const body = { ...data };
      delete body.confirmPassword;
      await internshipAuthService.register(body);
      router.replace("/(main)");
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || "Registration failed";
      Alert.alert("Registration Failed", message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={styles.keyboardView} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="always">
          <View style={styles.logoContainer}>
            <View style={styles.logoPlaceholder}>
              <Text style={styles.logoText}>ACL</Text>
            </View>
          </View>
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Register your internship profile</Text>
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <Controller control={control} name="firstName" render={({ field: { onChange, value } }) => (
              <ACLInput label="First Name" placeholder="Enter your first name" value={value} onChangeText={onChange} error={errors.firstName?.message} icon={<Ionicons name="person-outline" size={20} color={colors.primary} />} />
            )} />
            <Controller control={control} name="middleName" render={({ field: { onChange, value } }) => (
              <ACLInput label="Middle Name" placeholder="Optional" value={value} onChangeText={onChange} />
            )} />
            <Controller control={control} name="lastName" render={({ field: { onChange, value } }) => (
              <ACLInput label="Last Name" placeholder="Enter your last name" value={value} onChangeText={onChange} error={errors.lastName?.message} icon={<Ionicons name="person-outline" size={20} color={colors.primary} />} />
            )} />
            <Controller control={control} name="phoneNumber" render={({ field: { onChange, value } }) => (
              <ACLInput label="Phone Number" placeholder="e.g., 254700000000" keyboardType="phone-pad" value={value} onChangeText={onChange} error={errors.phoneNumber?.message} icon={<Ionicons name="call-outline" size={20} color={colors.primary} />} />
            )} />
            <Controller control={control} name="email" render={({ field: { onChange, value } }) => (
              <ACLInput label="Email Address" placeholder="Enter your email" keyboardType="email-address" autoCapitalize="none" value={value} onChangeText={onChange} error={errors.email?.message} icon={<Ionicons name="mail-outline" size={20} color={colors.primary} />} />
            )} />
            <Controller control={control} name="dateOfBirth" render={({ field: { onChange, value } }) => (
              <ACLInput label="Date of Birth" placeholder="YYYY-MM-DD" value={value} onChangeText={onChange} error={errors.dateOfBirth?.message} icon={<Ionicons name="calendar-outline" size={20} color={colors.primary} />} />
            )} />
            <Controller control={control} name="nationality" render={({ field: { onChange, value } }) => (
              <ACLInput label="Nationality" placeholder="Enter your nationality" value={value} onChangeText={onChange} error={errors.nationality?.message} icon={<Ionicons name="flag-outline" size={20} color={colors.primary} />} />
            )} />
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            <Controller control={control} name="institution" render={({ field: { onChange, value } }) => (
              <ACLInput label="Institution" placeholder="Enter your institution" value={value} onChangeText={onChange} error={errors.institution?.message} icon={<Ionicons name="school-outline" size={20} color={colors.primary} />} />
            )} />
            <Controller control={control} name="course" render={({ field: { onChange, value } }) => (
              <ACLInput label="Course" placeholder="Enter your course" value={value} onChangeText={onChange} error={errors.course?.message} icon={<Ionicons name="book-outline" size={20} color={colors.primary} />} />
            )} />
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>
            <Controller control={control} name="password" render={({ field: { onChange, value } }) => (
              <ACLInput label="Password" placeholder="Min 8 chars, upper, lower, number" secureTextEntry={!showPassword} value={value} onChangeText={onChange} error={errors.password?.message} icon={<Ionicons name="lock-closed-outline" size={20} color={colors.primary} />} rightIcon={
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color={colors.text.muted} />
                </TouchableOpacity>
              } />
            )} />
            <Controller control={control} name="confirmPassword" render={({ field: { onChange, value } }) => (
              <ACLInput label="Confirm Password" placeholder="Repeat your password" secureTextEntry={!showPassword} value={value} onChangeText={onChange} error={errors.confirmPassword?.message} icon={<Ionicons name="lock-closed-outline" size={20} color={colors.primary} />} />
            )} />
          </View>
          <TouchableOpacity style={styles.termsRow} onPress={() => {}}>
            <View style={[styles.termsCheckbox, termsAccepted && styles.termsCheckboxChecked]}>
              {termsAccepted && <Ionicons name="checkmark" size={14} color={colors.neutrals.white} />}
            </View>
            <Text style={styles.termsText}>I accept the <Text style={styles.termsLink}>Terms and Conditions</Text></Text>
          </TouchableOpacity>
          {errors.termsAccepted && <Text style={styles.errorText}>{errors.termsAccepted.message}</Text>}
          <ACLButton title="Create Account" onPress={handleSubmit(onSubmit)} variant="primary" fullWidth loading={isLoading} style={styles.registerButton} />
          <TouchableOpacity style={styles.loginLink} onPress={() => router.push("/(auth)/login")}>
            <Text style={styles.loginLinkText}>Already have an account? <Text style={styles.loginLinkHighlight}>Login</Text></Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  keyboardView: { flex: 1 },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing["2xl"], paddingBottom: spacing.xl },
  logoContainer: { alignItems: "center", marginBottom: spacing["2xl"] },
  logoPlaceholder: { width: 100, height: 100, borderRadius: 20, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  logoText: { fontSize: 32, fontWeight: "700" as any, color: colors.neutrals.white },
  header: { alignItems: "center", marginBottom: spacing["2xl"] },
  title: { fontSize: fontSizes["3xl"], fontWeight: fontWeights.bold, color: colors.text, marginBottom: spacing.xs },
  subtitle: { fontSize: fontSizes.md, color: colors.textSecondary },
  section: { marginBottom: spacing.lg },
  sectionTitle: { fontSize: fontSizes.md, fontWeight: fontWeights.bold, color: colors.primary, marginBottom: spacing.sm },
  termsRow: { flexDirection: "row", alignItems: "center", marginBottom: spacing.md, gap: spacing.sm },
  termsCheckbox: { width: 22, height: 22, borderRadius: 4, borderWidth: 2, borderColor: colors.border, alignItems: "center", justifyContent: "center" },
  termsCheckboxChecked: { backgroundColor: colors.primary, borderColor: colors.primary },
  termsText: { fontSize: fontSizes.sm, color: colors.textSecondary },
  termsLink: { color: colors.primary, fontWeight: fontWeights.semibold },
  errorText: { color: colors.error, fontSize: fontSizes.xs, marginBottom: spacing.sm, marginLeft: spacing.md },
  registerButton: { marginTop: spacing.sm },
  loginLink: { alignItems: "center", marginTop: spacing.lg },
  loginLinkText: { fontSize: fontSizes.md, color: colors.textSecondary },
  loginLinkHighlight: { color: colors.primary, fontWeight: fontWeights.semibold },
});
