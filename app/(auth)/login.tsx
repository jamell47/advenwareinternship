import React, { useState } from "react";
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

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export default function LoginScreen() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: { email: string; password: string }) => {
    setIsLoading(true);
    try {
      await internshipAuthService.login(data);
      router.replace("/(main)");
    } catch (error: any) {
      Alert.alert("Login Failed", error?.response?.data?.message || "Invalid email or password");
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
            <Text style={styles.appName}>ADVENWARE CAREER LINK</Text>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Login to your internship account</Text>
          </View>
          <Controller control={control} name="email" render={({ field: { onChange, value } }) => (
            <ACLInput label="Email Address" placeholder="Enter your email" keyboardType="email-address" autoCapitalize="none" value={value} onChangeText={onChange} error={errors.email?.message} icon={<Ionicons name="mail-outline" size={20} color={colors.primary} />} />
          )} />
          <Controller control={control} name="password" render={({ field: { onChange, value } }) => (
            <ACLInput label="Password" placeholder="Enter your password" secureTextEntry={!showPassword} value={value} onChangeText={onChange} error={errors.password?.message} icon={<Ionicons name="lock-closed-outline" size={20} color={colors.primary} />} rightIcon={
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color={colors.text.muted} />
              </TouchableOpacity>
            } />
          )} />
          <TouchableOpacity style={styles.forgotLink} onPress={() => router.push("/(auth)/forgot-password")}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
          <ACLButton title="Login" onPress={handleSubmit(onSubmit)} variant="primary" fullWidth loading={isLoading} style={styles.loginButton} />
          <TouchableOpacity style={styles.registerLink} onPress={() => router.push("/(auth)/register")}>
            <Text style={styles.registerText}>Don't have an account? <Text style={styles.registerLinkText}>Create Account</Text></Text>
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
  appName: { fontSize: fontSizes.lg, fontWeight: fontWeights.bold, color: colors.primary, letterSpacing: 1.5, marginBottom: spacing.sm },
  title: { fontSize: fontSizes["3xl"], fontWeight: fontWeights.bold, color: colors.text, marginBottom: spacing.xs },
  subtitle: { fontSize: fontSizes.md, color: colors.textSecondary },
  forgotLink: { alignSelf: "flex-end", marginBottom: spacing.md },
  forgotText: { color: colors.primary, fontSize: fontSizes.sm, fontWeight: fontWeights.semibold },
  loginButton: { marginTop: spacing.sm },
  registerLink: { alignItems: "center", marginTop: spacing.lg },
  registerText: { fontSize: fontSizes.md, color: colors.textSecondary },
  registerLinkText: { color: colors.primary, fontWeight: fontWeights.semibold },
});
