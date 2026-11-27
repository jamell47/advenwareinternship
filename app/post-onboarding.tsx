import { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { InternshipAuthProvider, useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { colors, spacing, fontSizes, fontWeights } from "../../src/api/config";

function PostOnboardingContent() {
  const router = useRouter();
  const { isAuthenticated } = useInternshipAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      const timer = setTimeout(() => {
        router.replace("/(auth)/login");
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, router]);

  if (isAuthenticated) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Almost There</Text>
      <Text style={styles.subtitle}>Login or create an account to continue.</Text>
    </View>
  );
}

export default function PostOnboardingScreen() {
  return (
    <InternshipAuthProvider>
      <PostOnboardingContent />
    </InternshipAuthProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: "center", justifyContent: "center", padding: spacing.lg },
  title: { fontSize: fontSizes["3xl"], fontWeight: fontWeights.bold, color: colors.text, marginBottom: spacing.sm },
  subtitle: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: "center" },
});
