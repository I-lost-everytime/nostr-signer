import { Pressable, StyleSheet } from "react-native";
import { colors, fontSizes, fonts } from "../app/styles";
import { Text } from "./Text";

type FooterButtonProps = {
  title: string;
  onPress(): void;
  secondary?: boolean;
  disabled?: boolean;
};

export function FooterButton({
  title,
  onPress,
  secondary,
  disabled = false,
}: FooterButtonProps) {
  return (
    <Pressable
      style={[
        styles.footerButton,
        secondary && styles.secondary,
        disabled && styles.disabled,
      ]}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  footerButton: {
    width: "100%",
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.primary,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  secondary: {
    backgroundColor: colors.primary + "AA",
  },
  disabled: {
    opacity: 0.6,
  },
  title: {
    fontSize: fontSizes.lg,
    fontFamily: fonts.medium,
  },
});
