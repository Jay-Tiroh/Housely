import Illustration from "@/assets/images/location-ill.svg";
import ThemedButton from "@/components/general/Button";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import { Colors, TextStyles } from "@/constants/Tokens";
import { useAuth } from "@/hooks/useAuth";

import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Location = () => {
  const { user } = useAuth();
  return (
    <SafeAvoidingView
      safeAreaStyle={styles.container}
      edges={["top", "bottom"]}
    >
      <View style={styles.topContainer}>
        <View style={styles.skipContainer}>
          <ThemedButton
            variant={{ size: "medium", type: "secondary" }}
            customStyles={[styles.skipButton]}
            action={"/home"}
          >
            <Text style={styles.skipText}>Skip</Text>
          </ThemedButton>
        </View>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
          }}
        >
          <Illustration width="100%" height={215} style={styles.illustration} />
          <View style={styles.textGroup}>
            <Text style={styles.heading}>
              Hi {user?.username}, Nice to meet you !
            </Text>
            <Text style={styles.subheading}>
              Choose your location to find property around you
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonGroup}>
        <ThemedButton
          variant={{ size: "large", type: "primary" }}
          text="Use current location"
          customStyles={styles.primaryButton}
          action={"/(location)/map"}
        />
        <ThemedButton
          variant={{ size: "large", type: "secondary" }}
          text="Select it manually"
          customStyles={styles.secondaryButton}
          action={"/(location)/map"}
        />
      </View>
    </SafeAvoidingView>
  );
};

export default Location;

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    backgroundColor: Colors.gray[25],
    padding: 20,
    justifyContent: "space-between",
    flex: 1,
    width: "100%",
  },
  skipContainer: {
    height: 50,
  },
  skipButton: {
    minWidth: 57,
    maxWidth: 75,
    height: 50,
    borderRadius: 24,
    borderColor: Colors.grayNeutral[200],
    alignSelf: "flex-end",
  },
  skipText: {
    ...TextStyles.p4Regular,
    color: Colors.grayNeutral[600],
  },
  illustration: {
    maxWidth: 298,
    alignSelf: "center",
    marginTop: 75,
    marginBottom: 46,
  },
  textGroup: {
    gap: 16,
    alignItems: "center",
  },
  heading: {
    ...TextStyles.h5SemiBold,
    color: Colors.grayNeutral[800],
  },
  subheading: {
    ...TextStyles.p3Regular,
    color: Colors.grayNeutral[400],
    textAlign: "center",
    maxWidth: 289,
  },

  topContainer: {
    flex: 1,
  },
  buttonGroup: {
    gap: 16,
    paddingBottom: 32,
    paddingTop: 104,
    // flex: 1,
    justifyContent: "flex-end",
  },
  primaryButton: {
    boxShadow: "0px 4px 15px rgba(127, 86, 217, 0.2)",
  },
  secondaryButton: {
    boxShadow: "0px 2px 4px rgba(127, 86, 217, 0.2)",
  },
});
