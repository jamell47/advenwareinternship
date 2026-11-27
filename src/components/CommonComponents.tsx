import { StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography, borderRadius } from "./config";

export function ScreenHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

export function LoadingState({ message }: { message?: string }) {
  return (
    <View style={styles.container}>
      <View style={styles.skeleton} />
      <View style={[styles.skeleton, styles.skeletonShort]} />
      <Text style={styles.text}>{message || "Loading..."}</Text>
    </View>
  );
}

export function EmptyState({ title, message, action }: { title: string; message: string; action?: { label: string; onPress: () => void } }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {action ? (
        <View style={styles.action}>
          <Text style={styles.actionText} onPress={action.onPress}>{action.label}</Text>
        </View>
      ) : null}
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View style={styles.container}>
      <Text style={styles.errorTitle}>Something went wrong</Text>
      <Text style={styles.message}>{message}</Text>
      <View style={styles.action}>
        {onRetry ? (
          <Text style={styles.retryText} onPress={onRetry}>Try Again</Text>
        ) : (
          <Text style={styles.retryText}>Please try again later</Text>
        )}
      </View>
    </View>
  );
}

export function StatusBadge({ status, colorMap }: { status: string; colorMap?: Record<string, string> }) {
  const colors: Record<string, string> = {
    PENDING: colors.warning,
    PROCESSING: colors.info,
    SUCCESSFUL: colors.success,
    SUCCESS: colors.success,
    FAILED: colors.error,
    DRAFT: colors.textMuted,
    UNDER_REVIEW: colors.info,
    APPROVED: colors.success,
    REJECTED: colors.error,
    PUBLISHED: colors.success,
    ...(colorMap || {}),
  };
  const badgeColor = colors[status] || colors.textMuted;
  return (
    <View style={[styles.badge, { backgroundColor: badgeColor + "20" }]}>
      <View style={[styles.dot, { backgroundColor: badgeColor }]} />
      <Text style={[styles.badgeText, { color: badgeColor }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: spacing.lg, paddingVertical: spacing.xl, alignItems: "center" },
  skeleton: { width: "100%", height: 16, backgroundColor: colors.divider, borderRadius: 4, marginBottom: spacing.sm },
  skeletonShort: { width: "60%", marginBottom: spacing.md },
  text: { color: colors.textMuted, fontSize: typography.sizes.md },
  title: { fontSize: typography.sizes.lg, fontWeight: typography.weights.bold, color: colors.text, marginBottom: spacing.sm, textAlign: "center" },
  message: { fontSize: typography.sizes.md, color: colors.textSecondary, textAlign: "center", marginBottom: spacing.lg },
  action: { marginTop: spacing.sm },
  actionText: { color: colors.primary, fontSize: typography.sizes.md, fontWeight: typography.weights.semibold },
  errorTitle: { fontSize: typography.sizes.lg, fontWeight: typography.weights.bold, color: colors.error, marginBottom: spacing.sm, textAlign: "center" },
  retryText: { color: colors.primary, fontSize: typography.sizes.md, fontWeight: typography.weights.semibold, padding: spacing.sm },
  badge: { flexDirection: "row", alignItems: "center", paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: borderRadius.sm },
  dot: { width: 6, height: 6, borderRadius: 3, marginRight: spacing.xs },
  badgeText: { fontSize: typography.sizes.xs, fontWeight: typography.weights.semibold },
});
