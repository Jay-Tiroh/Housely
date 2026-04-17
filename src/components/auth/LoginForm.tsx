import { Colors, TextStyles } from "@/constants/Tokens";
import { SignInFormData, signInSchema } from "@/constants/schemas/authSchemas";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { Alert, Text, TouchableOpacity, View } from "react-native";

import { styles } from "@/constants/authFormStyles";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "expo-router";
import ThemedButton from "../general/Button";
import ThemedInput from "../general/ThemedInput";

const LoginForm = () => {
  const [rememberMe, setRememberMe] = React.useState(false);
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [hasToggledPassword, setHasToggledPassword] = React.useState(false);
  const [focusedField, setFocusedField] = React.useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, dirtyFields },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });
  const { login, logout } = useUser();
  const navigation = useRouter();
  const onSubmit = async (data: SignInFormData) => {
    console.log("LOGIN DATA:", data);
    try {
      await login(data.email, data.password);
      navigation.push("/(location)");
    } catch (error) {
      console.error("Login error:", error);
      Alert.alert(
        "Login Failed",
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  return (
    <View>
      <View style={styles.formWrapper}>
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
              control={control}
              name="password"
              placeholder="Password"
              placeholderTextColor={Colors.grayNeutral[400]}
              secureTextEntry={!passwordVisible}
              style={{ flex: 1 }}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
            />
            <TouchableOpacity
              onPress={() => setPasswordVisible((prev) => !prev)}
              hitSlop={10}
            >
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

        <Link
          href="/"
          style={[TextStyles.p3Regular, { color: Colors.primary[600] }]}
        >
          Forgot password?
        </Link>
      </View>
      <ThemedButton
        variant={{ size: "large", type: "primary" }}
        text="Sign in"
        action={handleSubmit(onSubmit)}
      />{" "}
      {/* <ThemedButton
        variant={{ size: "large", type: "primary" }}
        text="Logout"
        action={handleSubmit(logout)}
      /> */}
    </View>
  );
};

export default LoginForm;
