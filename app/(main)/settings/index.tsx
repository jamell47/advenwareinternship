import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { ScreenHeader } from "../../src/components/CommonComponents";

export default function SettingsScreen() {
  const router = useRouter();
  const { logout, isAuthenticated } = useInternshipAuth();

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title="Settings" />
          <View style={styles.group}>
            <SettingsRow label="Notifications" detail="On" onPress={() => { /* Toggle */ }} />
            <SettingsRow label="Account Settings" detail="" onPress={() => { /* Account settings */ }} />
            <SettingsRow label="Privacy" detail="" onPress={() => { /* Privacy policy */ }} />
            <SettingsRow label="Terms" detail="" onPress={() => { /* Terms of service */ }} />
          </View>
          <TouchableOpacity style={styles.helpButton} onPress={() => router.push("/(main)/support")}>
            <Text style={styles.helpButtonText}>Help & Support</Text>
          </TouchableOpacity>
          {isAuthenticated ? (
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

function SettingsRow({ label, detail, onPress }: { label: string; detail: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={styles.rowRight}>
        {detail ? <Text style={styles.rowDetail}>{detail}</Text> : null}
        <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  group: { backgroundColor: colors.surface, borderRadius: 12, marginBottom: spacing.lg, overflow: "hidden" },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.divider },
  rowLabel: { fontSize: fontSizes.md, color: colors.text },
  rowRight: { flexDirection: "row", alignItems: "center" },
  rowDetail: { fontSize: fontSizes.sm, color: colors.textMuted, marginRight: spacing.sm },
  helpButton: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, alignItems: "center", marginBottom: spacing.md },
  helpButtonText: { fontSize: fontSizes.md, color: colors.primary, fontWeight: fontWeights.semibold },
  logoutButton: { backgroundColor: colors.errorLight, borderRadius: 12, paddingVertical: spacing.lg, alignItems: "center" },
  logoutButtonText: { color: colors.error, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
