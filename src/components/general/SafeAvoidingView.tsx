import React from "react";
import {
  KeyboardAvoidingView,
  KeyboardAvoidingViewProps,
  Platform,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from "react-native";
import {
  SafeAreaView,
  SafeAreaViewProps,
} from "react-native-safe-area-context";

interface ThemedAvoidingViewProps extends KeyboardAvoidingViewProps {
  children?: React.ReactNode;
  offset?: number;
}

interface SafeAvoidingViewProps
  extends SafeAreaViewProps, ThemedAvoidingViewProps {
  isAvoiding?: boolean;
  edges?: SafeAreaViewProps["edges"];
  safeAreaStyle?: StyleProp<ViewStyle>;
  avoidingViewStyle?: StyleProp<ViewStyle>;
}

const SafeAvoidingView = ({
  children,
  edges = ["bottom"],
  isAvoiding = false,
  offset = 40,
  safeAreaStyle,
  avoidingViewStyle,
  ...props
}: SafeAvoidingViewProps) => {
  return (
    <SafeAreaView
      edges={edges}
      {...props}
      style={[styles.container, safeAreaStyle]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={offset}
        enabled={isAvoiding} // ← just this, no keyboardHidden check
        style={[styles.container, styles.flex, avoidingViewStyle]}
      >
        {children}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SafeAvoidingView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: Colors.background,
  },
  padded: {
    padding: 20,
  },
  flex: {
    flex: 1,
  },
  flexGrow: {
    flexGrow: 1,
  },
});
