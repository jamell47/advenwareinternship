import React, { memo, useState, useCallback, useMemo } from "react";
import { View, TextInput, Text, StyleSheet, TextInputProps, ViewStyle } from "react-native";
import { colors, typography, spacing, borderRadius } from "../api/config";

export interface ACLInputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

const ACLTextInput = memo<TextInputProps & { rightIcon?: React.ReactNode }>(
  function ACLTextInput({ style, rightIcon, ...props }) {
    const resolvedStyle = useMemo(
      () => [styles.textInput, style, rightIcon ? { paddingRight: 40 } : undefined],
      [style, rightIcon],
    );
    return <TextInput style={resolvedStyle} placeholderTextColor={colors.textMuted} {...props} />;
  },
);

export const ACLInput: React.FC<ACLInputProps> = ({
  label,
  error,
  icon,
  rightIcon,
  containerStyle,
  style,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputFocused,
          error && styles.inputError,
          icon ? { paddingLeft: spacing.sm } : undefined,
        ]}
      >
        {icon && <View style={styles.icon}>{icon}</View>}
        <ACLTextInput style={style} rightIcon={rightIcon} onFocus={(e) => { setIsFocused(true); props.onFocus?.(e); }} onBlur={(e) => { setIsFocused(false); props.onBlur?.(e); }} {...props} />
        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: spacing.md },
  label: { fontSize: typography.fontSizes.sm, fontWeight: typography.fontWeights.semibold, color: colors.primaryDark, marginBottom: 6 },
  inputContainer: { flexDirection: "row", alignItems: "center", backgroundColor: colors.surface, borderRadius: borderRadius.md, paddingHorizontal: spacing.lg, minHeight: 50, borderWidth: 1, borderColor: colors.border },
  inputFocused: { borderColor: colors.primary, borderWidth: 1.5 },
  inputError: { borderColor: colors.error, borderWidth: 1.5 },
  icon: { marginRight: spacing.sm },
  rightIcon: { position: "absolute", right: 12 },
  textInput: { flex: 1, fontSize: typography.fontSizes.md, color: colors.text, paddingVertical: spacing.sm },
  errorText: { fontSize: typography.fontSizes.xs, color: colors.error, marginTop: 2 },
});
