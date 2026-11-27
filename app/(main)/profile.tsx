import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { ScreenHeader } from "../../src/components/CommonComponents";

export default function ProfileScreen() {
  const router = useRouter();
  const { user } = useInternshipAuth();

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <View style={styles.container}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.firstName?.charAt(0) || "?"}{user?.lastName?.charAt(0) || ""}</Text>
          </View>
          <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <Text style={styles.phone}>{user?.phoneNumber || "Not set"}</Text>
        </View>
        <View style={styles.infoCard}>
          <InfoRow label="Institution" value={user?.studentProfile?.institution || "Not set"} />
          <InfoRow label="Course" value={user?.studentProfile?.course || "Not set"} />
          <InfoRow label="Year" value={user?.studentProfile?.currentYear || "Not set"} />
          <InfoRow label="Nationality" value={user?.studentProfile?.nationality || "Not set"} />
        </View>
        <TouchableOpacity style={styles.button} onPress={() => router.push("/(main)/edit-profile")}>
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => router.push("/(main)/change-password")}>
          <Text style={styles.secondaryButtonText}>Change Password</Text>
        </TouchableOpacity>
      </View>
    </GestureHandlerRootView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  profileHeader: { alignItems: "center", marginBottom: spacing.xl },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center", marginBottom: spacing.md },
  avatarText: { fontSize: 28, color: colors.neutrals.white, fontWeight: fontWeights.bold },
  name: { fontSize: fontSizes["2xl"], fontWeight: fontWeights.bold, color: colors.text },
  email: { fontSize: fontSizes.md, color: colors.textSecondary, marginTop: spacing.xs },
  phone: { fontSize: fontSizes.md, color: colors.textMuted, marginTop: spacing.xs },
  infoCard: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.lg },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.divider },
  label: { fontSize: fontSizes.md, color: colors.textSecondary },
  value: { fontSize: fontSizes.md, color: colors.text, fontWeight: fontWeights.semibold, flex: 1, textAlign: "right" },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: spacing.md, alignItems: "center", marginBottom: spacing.md },
  buttonText: { color: colors.neutrals.white, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
  secondaryButton: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  secondaryButtonText: { color: colors.text, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
