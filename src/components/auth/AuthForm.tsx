import { Colors, TextStyles } from "@/constants/Tokens";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import {
  SignInFormData,
  signInSchema,
  SignUpFormData,
  signUpSchema,
} from "@/constants/schemas/authSchemas";

import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "expo-router";
import { useForm } from "react-hook-form";

import ThemedButton from "../general/Button";
import ThemedInput from "../general/ThemedInput";

type AuthFormProps = {
  page: string;
};

type FieldConfig = {
  label: string;
  keyboardType: string;
  secure?: boolean;
};

const AuthForm = ({ page }: AuthFormProps) => {
  const [rememberMe, setRememberMe] = React.useState(false);
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [hasToggledPassword, setHasToggledPassword] = React.useState(false);
  const [focusedField, setFocusedField] = React.useState<string | null>(null);

  const schema = page === "login" ? signInSchema : signUpSchema;

  const {
    control,
    handleSubmit,
    formState: { errors, dirtyFields },
  } = useForm<SignUpFormData | SignInFormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: { username: "", email: "", password: "" },
  });

  const togglePasswordVisibility = () => {
    setHasToggledPassword(true);
    setPasswordVisible((prev) => !prev);
  };

  const fieldsConfig: Record<string, FieldConfig> = {
    username: {
      label: "Username",
      keyboardType: "default",
    },
    email: {
      label: "Email",
      keyboardType: "email-address",
    },
    password: {
      label: "Password",
      keyboardType: "default",
      secure: true,
    },
  };

  const activeFields =
    page === "login"
      ? ["email", "password"]
      : ["username", "email", "password"];

  const onSubmit = (data: SignUpFormData | SignInFormData) => {
    console.log("FORM DATA:", data);
  };

  return (
    <View>
      <View style={styles.formWrapper}>
        {activeFields.map((fieldName) => {
          const field = fieldsConfig[fieldName];

          return (
            <View key={fieldName} style={styles.field}>
              <Text style={styles.labelText}>{field.label}</Text>

              <View
                style={[
                  styles.inputWrapper,
                  {
                    borderColor:
                      focusedField === fieldName
                        ? Colors.primary[700]
                        : Colors.grayNeutral[300],
                  },
                ]}
              >
                <ThemedInput
                  // Only remount password input after user has toggled once,
                  // so it starts secure and never flashes on first render
                  key={
                    field.secure && hasToggledPassword
                      ? `${fieldName}-${passwordVisible}`
                      : fieldName
                  }
                  control={control}
                  name={
                    fieldName as keyof SignUpFormData | keyof SignInFormData
                  }
                  placeholder={field.label}
                  placeholderTextColor={Colors.grayNeutral[400]}
                  keyboardType={field.keyboardType as any}
                  autoCapitalize="none"
                  autoComplete={
                    field.secure ? "off" : (field.label.toLowerCase() as any)
                  }
                  secureTextEntry={field.secure ? !passwordVisible : false}
                  style={{ flex: 1 }}
                  onFocus={() => setFocusedField(fieldName)}
                  onBlur={() => setFocusedField(null)}
                />

                {/* Success check */}
                {dirtyFields[fieldName as keyof typeof dirtyFields] &&
                  !errors[fieldName as keyof typeof errors] &&
                  fieldName !== "password" && (
                    <FontAwesome5
                      name="check"
                      size={14}
                      color={Colors.primary[700]}
                    />
                  )}

                {/* Password toggle */}
                {fieldName === "password" && (
                  <TouchableOpacity
                    onPress={togglePasswordVisibility}
                    hitSlop={10}
                  >
                    <FontAwesome5
                      name={passwordVisible ? "eye-slash" : "eye"}
                      size={16}
                      color={Colors.grayNeutral[400]}
                    />
                  </TouchableOpacity>
                )}
              </View>

              {/* Error message */}
              {errors[fieldName as keyof typeof errors] && (
                <Text style={styles.errorText}>
                  {errors[fieldName as keyof typeof errors]?.message as string}
                </Text>
              )}
            </View>
          );
        })}
      </View>

      {/* Remember me + forgot password */}
      <View style={styles.rowBetween}>
        <View style={styles.rememberMeWrapper}>
          <TouchableOpacity
            onPress={() => setRememberMe((prev) => !prev)}
            hitSlop={10}
            style={[
              styles.checkbox,
              {
                borderColor: rememberMe
                  ? Colors.primary[700]
                  : Colors.grayNeutral[400],
                backgroundColor: rememberMe
                  ? Colors.primary[700]
                  : Colors.gray[25],
              },
            ]}
          >
            {rememberMe && (
              <FontAwesome5 name="check" size={8} color={Colors.gray[25]} />
            )}
          </TouchableOpacity>

          <Text style={styles.regularText}>Remember me</Text>
        </View>

        {page === "login" && (
          <Link
            href="/"
            style={[TextStyles.p3Regular, { color: Colors.primary[600] }]}
          >
            Forgot password?
          </Link>
        )}
      </View>

      {/* Submit */}
      <ThemedButton
        variant={{ size: "large", type: "primary" }}
        text={page === "login" ? "Sign in" : "Sign up"}
        action={handleSubmit(onSubmit)}
      />
    </View>
  );
};

export default AuthForm;

const styles = StyleSheet.create({
  formWrapper: {
    width: "100%",
    gap: 20,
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
