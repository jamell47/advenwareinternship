import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { colors, spacing, typography, fontSizes, fontWeights } from "../../src/api/config";
import { useInternshipAuth } from "../../src/context/InternshipAuthContext";
import { ScreenHeader } from "../../src/components/CommonComponents";
import { internshipAuthService } from "../../src/services/internshipAuthService";
import { internshipApiClient, attachInternshipAuthToken } from "../../src/services/internshipApiClient";
import { OpportunityCard } from "../../src/components/cards/OpportunityCard";

export default function ApplicationReviewScreen() {
  const router = useRouter();
  const { opportunityId } = useLocalSearchParams();
  const { user } = useInternshipAuth();

  const data: any = {
    personalInfo: {
      firstName: user?.firstName,
      lastName: user?.lastName,
      email: user?.email,
      phoneNumber: user?.phoneNumber,
    },
    academicInfo: { institution: "Current institution", course: "Current course" },
    preferences: { location: "Preferred location", field: "Preferred field", organization: "Preferred org", duration: "Preferred duration" },
  };

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <View style={styles.container}>
        <ScreenHeader title="Review Application" subtitle="Check your details before submitting" />
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <Text>Name: {data.personalInfo.firstName} {data.personalInfo.lastName}</Text>
          <Text>Email: {data.personalInfo.email}</Text>
          <Text>Phone: {data.personalInfo.phoneNumber}</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Academic Information</Text>
          <Text>Institution: {data.academicInfo.institution}</Text>
          <Text>Course: {data.academicInfo.course}</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <Text>Location: {data.preferences.location}</Text>
          <Text>Field: {data.preferences.field}</Text>
          <Text>Organization: {data.preferences.organization}</Text>
          <Text>Duration: {data.preferences.duration}</Text>
        </View>
        <View style={styles.buttonRow}>
          <Text style={styles.buttonText} onPress={() => router.back()}>Edit Information</Text>
          <Text style={styles.submitText} onPress={() => router.replace("/(main)/application/submitted")}>Submit</Text>
        </View>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  section: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.md },
  sectionTitle: { fontSize: fontSizes.md, fontWeight: fontWeights.bold, color: colors.primary, marginBottom: spacing.sm },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", marginTop: spacing.lg },
  buttonText: { color: colors.text, fontSize: fontSizes.md },
  submitText: { color: colors.primary, fontSize: fontSizes.md, fontWeight: fontWeights.semibold },
});
