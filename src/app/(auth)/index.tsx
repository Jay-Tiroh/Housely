import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import Spacer from "@/components/general/Spacer";
import { Colors, TextStyles } from "@/constants/Tokens";
import Facebook from "@assets/images/facebook.svg";
import Google from "@assets/images/google.svg";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const loginDetails = {
  page: "login",
  title: "Welcome back!",
  subtitle: "Sign in with your email and password or social media to continue",
  fields: ["email", "password"],
};

const index = () => {
  const socialIcons = [
    { name: "facebook", Icon: Facebook },
    { name: "google", Icon: Google },
  ];

  const navigation = useRouter();

  const handlePress = (page: string) => {
    navigation.push(`/(auth)?page=${encodeURIComponent(page)}`);
  };

  const { page = "login" } = useLocalSearchParams<{ page: string }>();

  return (
    <SafeAvoidingView
      safeAreaStyle={styles.container}
      edges={["bottom", "top"]}
    >
      <Spacer height={24} />
      <View style={styles.contentContainer}>
        <View style={{ gap: 8, maxWidth: 327 }}>
          <Text
            style={[TextStyles.h5SemiBold, { color: Colors.grayNeutral[800] }]}
          >
            {loginDetails.title}
          </Text>
          <Text
            style={[TextStyles.p3Regular, { color: Colors.grayNeutral[400] }]}
          >
            {loginDetails.subtitle}
          </Text>
        </View>

        {page === "login" ? <LoginForm /> : <RegisterForm />}

        <View style={styles.bottomContent}>
          <Text style={[styles.regularText]}>Or</Text>
          <View style={{ flexDirection: "row", gap: 16 }}>
            {socialIcons.map(({ name, Icon }) => (
              <TouchableOpacity
                key={name}
                style={{
                  width: 46,
                  height: 46,
                  backgroundColor: Colors.grayNeutral[200],
                  borderRadius: 23,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Icon width={24} height={24} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <Text style={[styles.regularText, { textAlign: "center" }]}>
          Don’t have account ?{" "}
          <Text
            onPress={() => {
              handlePress("signUp");
            }}
            style={[TextStyles.p3Medium, { color: Colors.primary[600] }]}
          >
            Sign up
          </Text>
        </Text>
      </View>
    </SafeAvoidingView>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: Colors.gray[25],
    padding: 20,
    gap: 32,
  },
  contentContainer: {
    gap: 32,
    flex: 1,
  },
  bottomContent: {
    // paddingBottom: 48,
    alignItems: "center",
    gap: 24,
  },
  regularText: {
    ...TextStyles.p3Regular,
    color: Colors.grayNeutral[800],
  },
});
