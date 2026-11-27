import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights, borderRadius } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { ScreenHeader } from "../../src/components/CommonComponents";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "verify" | "reset">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendCode = async () => {
    setLoading(true);
    setError("");
    try {
      await internshipApiClient.post("/auth/forgot-password", { email });
      setStep("verify");
    } catch (e) {
      setError((e as any)?.response?.data?.message || "Failed to send code");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await internshipApiClient.post("/auth/reset-password", { token: code, newPassword });
      Alert.alert("Success", "Password reset successfully. Please login.");
      setStep("email");
      router.replace("/(auth)/login");
    } catch (e) {
      setError((e as any)?.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: any = { height: 50, justifyContent: "center", borderWidth: 1, borderColor: colors.border, borderRadius: borderRadius.md, paddingHorizontal: spacing.md };

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="always">
          <View style={styles.logoContainer}>
            <View style={styles.logoPlaceholder}>
              <Text style={styles.logoText}>ACL</Text>
            </View>
          </View>
          <ScreenHeader title="Forgot Password?" subtitle="Enter your email to reset your password" />

          {step === "email" ? (
            <View>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Email Address</Text>
                <View style={styles.inputWrapper}>
                  <TouchableOpacity style={inputStyle}>
                    <Text style={email ? styles.inputText : styles.inputPlaceholder}>
                      {email || "Enter your email"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <TouchableOpacity style={styles.button} onPress={handleSendCode} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? "Sending..." : "Send Code"}</Text>
              </TouchableOpacity>
            </View>
          ) : step === "verify" ? (
            <View>
              <Text style={styles.instruction}>Enter the verification code sent to {email}</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Verification Code</Text>
                <View style={styles.inputWrapper}>
                  <TouchableOpacity style={inputStyle}>
                    <Text style={code ? styles.inputText : styles.inputPlaceholder}>
                      {code || "Enter code"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <TouchableOpacity style={styles.button} onPress={() => setStep("reset")} disabled={loading}>
                <Text style={styles.buttonText}>Verify &amp; Continue</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.link} onPress={() => { setStep("email"); setError(""); }}>
                <Text style={styles.linkText}>Back to Email</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>New Password</Text>
                <View style={styles.inputWrapper}>
                  <TouchableOpacity style={inputStyle}>
                    <Text style={newPassword ? styles.inputText : styles.inputPlaceholder}>{"••••••••"}</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Confirm Password</Text>
                <View style={styles.inputWrapper}>
                  <TouchableOpacity style={inputStyle}>
                    <Text style={confirmPassword ? styles.inputText : styles.inputPlaceholder}>{"••••••••"}</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <TouchableOpacity style={styles.button} onPress={handleResetPassword} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? "Resetting..." : "Reset Password"}</Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity style={styles.backLink} onPress={() => router.replace("/(auth)/login")}>
            <Text style={styles.backLinkText}>Back to Login</Text>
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
  logoContainer: { alignItems: "center", marginBottom: spacing["2xl"] },
  logoPlaceholder: { width: 100, height: 100, borderRadius: borderRadius.md, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  logoText: { fontSize: 32, fontWeight: "700" as any, color: colors.neutrals.white },
  inputContainer: { marginBottom: spacing.md },
  label: { fontSize: fontSizes.sm, color: colors.textSecondary, marginBottom: spacing.xs, fontWeight: "600" as any },
  inputWrapper: { borderWidth: 1, borderColor: colors.border, borderRadius: borderRadius.md, paddingHorizontal: spacing.md },
  inputText: { fontSize: fontSizes.md, color: colors.text },
  inputPlaceholder: { fontSize: fontSizes.md, color: colors.textMuted },
  instruction: { fontSize: fontSizes.md, color: colors.textSecondary, marginBottom: spacing.lg, textAlign: "center" },
  button: { backgroundColor: colors.primary, borderRadius: borderRadius.md, paddingVertical: spacing.md, alignItems: "center", marginBottom: spacing.md },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
  error: { color: colors.error, fontSize: fontSizes.sm, marginBottom: spacing.sm, textAlign: "center" },
  link: { alignItems: "center", marginBottom: spacing.md },
  linkText: { color: colors.primary, fontSize: fontSizes.sm },
  backLink: { alignItems: "center", marginTop: spacing.lg },
  backLinkText: { color: colors.textMuted, fontSize: fontSizes.md },
});
