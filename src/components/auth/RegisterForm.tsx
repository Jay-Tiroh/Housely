import { Colors } from "@/constants/Tokens";
import { SignUpFormData, signUpSchema } from "@/constants/schemas/authSchemas";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";

import { styles } from "@/constants/authFormStyles";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "expo-router";
import ThemedButton from "../general/Button";
import ThemedInput from "../general/ThemedInput";

const RegisterForm = () => {
  const [rememberMe, setRememberMe] = React.useState(false);
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [hasToggledPassword, setHasToggledPassword] = React.useState(false);
  const [focusedField, setFocusedField] = React.useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, dirtyFields },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: "onChange",
    defaultValues: { username: "", email: "", password: "" },
  });

  const togglePasswordVisibility = () => {
    setHasToggledPassword(true);
    setPasswordVisible((prev) => !prev);
  };

  const { register, isRegistering, registerError, hasRegistered } = useAuth();
  const navigation = useRouter();
  const onSubmit = (data: SignUpFormData) => {
    register(
      {
        email: data.email,
        password: data.password,
        username: data.username,
      },
      {
        onSuccess: () => navigation.push("/(location)"),
        onError: (error) => console.log("Register failed:", error),
      },
    );
  };
  return (
    <View>
      <View style={styles.formWrapper}>
        {/* Username */}
        <View style={styles.field}>
          <Text style={styles.labelText}>Username</Text>
          <View
            style={[
              styles.inputWrapper,
              {
                borderColor:
                  focusedField === "username"
                    ? Colors.primary[700]
                    : Colors.grayNeutral[300],
              },
            ]}
          >
            <ThemedInput
              control={control}
              name="username"
              placeholder="Username"
              placeholderTextColor={Colors.grayNeutral[400]}
              keyboardType="default"
              autoCapitalize="none"
              autoComplete="username"
              style={{ flex: 1 }}
              onFocus={() => setFocusedField("username")}
              onBlur={() => setFocusedField(null)}
            />
            {dirtyFields.username && !errors.username && (
              <FontAwesome5
                name="check"
                size={14}
                color={Colors.primary[700]}
              />
            )}
          </View>
          {errors.username && (
            <Text style={styles.errorText}>{errors.username.message}</Text>
          )}
        </View>

        {/* Email */}
        <View style={styles.field}>
          <Text style={styles.labelText}>Email</Text>
          <View
            style={[
              styles.inputWrapper,
              {
                borderColor:
                  focusedField === "email"
                    ? Colors.primary[700]
                    : Colors.grayNeutral[300],
              },
            ]}
          >
            <ThemedInput
              control={control}
              name="email"
              placeholder="Email"
              placeholderTextColor={Colors.grayNeutral[400]}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              style={{ flex: 1 }}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
            />
            {dirtyFields.email && !errors.email && (
              <FontAwesome5
                name="check"
                size={14}
                color={Colors.primary[700]}
              />
            )}
          </View>
          {errors.email && (
            <Text style={styles.errorText}>{errors.email.message}</Text>
          )}
        </View>

        {/* Password */}
        <View style={styles.field}>
          <Text style={styles.labelText}>Password</Text>
          <View
            style={[
              styles.inputWrapper,
              {
                borderColor:
                  focusedField === "password"
                    ? Colors.primary[700]
                    : Colors.grayNeutral[300],
              },
            ]}
          >
            <ThemedInput
              key={
                hasToggledPassword ? `password-${passwordVisible}` : "password"
              }
              control={control}
              name="password"
              placeholder="Password"
              placeholderTextColor={Colors.grayNeutral[400]}
              autoCapitalize="none"
              autoComplete="off"
              secureTextEntry={!passwordVisible}
              style={{ flex: 1 }}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
            />
            <TouchableOpacity onPress={togglePasswordVisibility} hitSlop={10}>
              <FontAwesome5
                name={passwordVisible ? "eye-slash" : "eye"}
                size={16}
                color={Colors.grayNeutral[400]}
              />
            </TouchableOpacity>
          </View>
          {errors.password && (
            <Text style={styles.errorText}>{errors.password.message}</Text>
          )}
        </View>
      </View>

      {/* Remember me */}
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
      </View>

      <ThemedButton
        variant={{ size: "large", type: "primary" }}
        text={isRegistering ? "Signing up..." : "Sign up"}
        action={handleSubmit(onSubmit)}
        disabled={isRegistering}
      />
      {registerError && (
        <Text style={styles.errorText}>{registerError.message}</Text>
      )}
    </View>
  );
};

export default RegisterForm;
