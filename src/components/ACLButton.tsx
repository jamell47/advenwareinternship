import React from "react";
import { View, Text, TouchableOpacity, ViewStyle, TextStyle, ActivityIndicator } from "react-native";
import { colors, typography, borderRadius, spacing, shadows } from "../api/config";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";

interface ACLButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const ACLButton: React.FC<ACLButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  style,
}) => {
  const bgColor =
    variant === "primary" || variant === "secondary" || variant === "danger"
      ? colors.primary.blue
      : variant === "outline"
      ? colors.neutrals.white
      : "transparent";

  const textColor =
    variant === "outline" || variant === "ghost" ? colors.primary.blue : colors.neutrals.white;

  return (
    <TouchableOpacity
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 14,
          paddingHorizontal: 24,
          borderRadius: borderRadius.lg,
          minHeight: 48,
          opacity: disabled ? 0.5 : 1,
          backgroundColor: bgColor,
          ...(variant === "outline" ? { borderWidth: 2, borderColor: colors.primary.blue } : {}),
          ...shadows.md,
          ...(variant === "ghost" ? { shadowOpacity: 0, elevation: 0 } : {}),
          width: fullWidth ? "100%" : undefined,
          ...style,
        },
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading && <ActivityIndicator size="small" color={textColor} style={{ marginRight: icon ? spacing.sm : 0 }} />}
      {!loading && icon && <View style={{ marginRight: spacing.sm }}>{icon}</View>}
      <Text style={{ fontSize: typography.fontSizes.md, fontWeight: typography.fontWeights.semibold, textAlign: "center", color: textColor }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default ACLButton;
