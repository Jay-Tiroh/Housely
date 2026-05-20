import { Colors, TextStyles } from "@constants/Tokens";
import { Href, useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";

type ButtonProps = {
  children?: React.ReactNode;
  text?: string;
  customStyles?: ViewStyle | ViewStyle[];
  action?: Href | (() => void);
  disabled?: boolean;
  variant?: {
    size: "small" | "medium" | "large";
    type: "primary" | "secondary" | "tertiary";
  };
};

const STATE = {
  default: Colors.primary[600],
  pressed: Colors.primary[800],
  disabled: Colors.primary[300],
};

const TYPE = {
  primary: {
    backgroundColor: STATE.default,
    borderColor: STATE.default,
    textColor: Colors.white,
  },
  secondary: {
    backgroundColor: "transparent",
    borderColor: STATE.default,
    textColor: STATE.default,
  },
  tertiary: {
    backgroundColor: "transparent",
    borderColor: "transparent",
    textColor: STATE.default,
  },
};

const SIZE = {
  small: {
    paddingHorizontal: 8,
    text: TextStyles.p3Regular,
  },
  medium: {
    paddingHorizontal: 16,
    text: TextStyles.p2Regular,
  },
  large: {
    paddingHorizontal: 24,
    text: TextStyles.p1Regular,
  },
};

const resolveColor = (color: string, disabled: boolean): string => {
  if (!disabled) return color;

  // replace any primary[800] with primary[300]
  if (color === Colors.primary[800]) return Colors.primary[300];

  // optional: also downgrade default primary
  if (color === Colors.primary[600]) return Colors.primary[300];
  return color;
};

const ThemedButton = ({
  children,
  text,
  variant = { size: "medium", type: "primary" },
  customStyles,
  action,
  disabled = false,
}: ButtonProps) => {
  const router = useRouter();

  const handlePress = () => {
    if (disabled) return;
    if (typeof action === "function") return action();
    if (action) router.push(action);
  };

  const typeConfig = TYPE[variant.type];
  const sizeConfig = SIZE[variant.size];

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => {
        const bg =
          pressed && variant.type === "primary"
            ? STATE.pressed
            : typeConfig.backgroundColor;

        return [
          styles.base,
          {
            backgroundColor: resolveColor(bg, disabled),
            borderColor: resolveColor(typeConfig.borderColor, disabled),
          },
          sizeConfig,
          customStyles,
        ];
      }}
    >
      {!children ? (
        <Text
          style={[
            sizeConfig.text,
            {
              color: disabled ? Colors.white : typeConfig.textColor,
            },
          ]}
        >
          {text}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
};

export default ThemedButton;

const styles = StyleSheet.create({
  base: {
    height: 63,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 4,
    width: "100%",
    paddingVertical: 8,
    borderWidth: 1,
  },
});
