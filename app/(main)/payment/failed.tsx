import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { ScreenHeader } from "../../src/components/CommonComponents";

export default function PaymentFailedScreen() {
  const router = useRouter();

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <View style={styles.container}>
        <View style={styles.failIcon}>
          <Text style={styles.failMark}>✕</Text>
        </View>
        <Text style={styles.title}>Payment Failed</Text>
        <Text style={styles.subtitle}>Your payment could not be completed. Please check your M-Pesa balance and try again.</Text>
        <TouchableOpacity style={styles.button} onPress={() => router.replace("/(main)/payment")}>
          <Text style={styles.buttonText}>Try Again</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} onPress={() => router.replace("/(main)/payment")}>
          <Text style={styles.secondaryButtonText}>View Payment History</Text>
        </TouchableOpacity>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background, justifyContent: "center", paddingHorizontal: spacing.lg },
  failIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.errorLight, alignItems: "center", justifyContent: "center", alignSelf: "center", marginBottom: spacing.lg },
  failMark: { fontSize: 40, color: colors.error },
  title: { fontSize: fontSizes["3xl"], fontWeight: fontWeights.bold, color: colors.text, textAlign: "center", marginBottom: spacing.md },
  subtitle: { fontSize: fontSizes.md, color: colors.textSecondary, textAlign: "center", marginBottom: spacing.xl },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center", marginBottom: spacing.md },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
  secondaryButton: { backgroundColor: colors.surface, borderRadius: 12, paddingVertical: spacing.md, alignItems: "center", borderWidth: 1, borderColor: colors.border },
  secondaryButtonText: { color: colors.text, fontSize: fontSizes.md },
});
