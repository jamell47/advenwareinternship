import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { ScreenHeader } from "../../src/components/CommonComponents";

export default function PaymentSuccessScreen() {
  const router = useRouter();

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <View style={styles.container}>
        <View style={styles.successIcon}>
          <Text style={styles.checkmark}>✓</Text>
        </View>
        <Text style={styles.title}>Payment Successful</Text>
        <View style={styles.detailsCard}>
          <View style={styles.row}>
            <Text style={styles.label}>Amount</Text>
            <Text style={styles.value}>KSh 3,000</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Transaction Reference</Text>
            <Text style={styles.value}>{(Math.random().toString(36).substring(2, 12)).toUpperCase()}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{new Date().toLocaleDateString()}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.button} onPress={() => router.replace("/(main)")}>
          <Text style={styles.buttonText}>Continue Application</Text>
        </TouchableOpacity>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.lg, paddingTop: spacing.xxl },
  successIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.successLight, alignItems: "center", justifyContent: "center", alignSelf: "center", marginBottom: spacing.lg },
  checkmark: { fontSize: 40, color: colors.success },
  title: { fontSize: fontSizes["3xl"], fontWeight: fontWeights.bold, color: colors.text, textAlign: "center", marginBottom: spacing.xl },
  detailsCard: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.xl },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: spacing.md },
  label: { fontSize: fontSizes.md, color: colors.textSecondary },
  value: { fontSize: fontSizes.md, color: colors.text, fontWeight: fontWeights.semibold },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center" },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
