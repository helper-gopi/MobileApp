/**
 * Reusable Button Component
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        styles[`${size}_button`],
        styles[`${variant}_button`],
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? colors.white : colors.primary}
          size="small"
        />
      ) : (
        <Text
          style={[
            styles.text,
            styles[`${size}_text`],
            styles[`${variant}_text`],
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    flexDirection: 'row',
  },
  sm_button: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  md_button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  lg_button: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    minHeight: 50,
  },
  primary_button: {
    backgroundColor: colors.primary,
  },
  secondary_button: {
    backgroundColor: colors.secondary,
  },
  outline_button: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    ...typography.button,
    textAlign: 'center',
  },
  sm_text: {
    fontSize: 14,
  },
  md_text: {
    fontSize: 16,
  },
  lg_text: {
    fontSize: 18,
  },
  primary_text: {
    color: colors.white,
  },
  secondary_text: {
    color: colors.white,
  },
  outline_text: {
    color: colors.primary,
  },
});
