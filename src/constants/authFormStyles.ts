import { Colors, TextStyles } from "@/constants/Tokens";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  formWrapper: {
    width: "100%",
    gap: 16,
  },

  field: {},

  labelText: {
    ...TextStyles.p3SemiBold,
    color: Colors.grayNeutral[800],
    marginBottom: 2,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    height: 48,
  },

  errorText: {
    ...TextStyles.p4Regular,
    color: Colors.error[400],
    marginTop: 4,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,

    marginBottom: 32,
  },

  rememberMeWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },

  regularText: {
    ...TextStyles.p3Regular,
    color: Colors.grayNeutral[800],
  },
});
