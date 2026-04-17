import ThemedButton from "@/components/general/Button";
import ThemedTextInput from "@/components/general/ThemedInput";
import { Colors, TextStyles } from "@/constants/Tokens";
import Feather from "@expo/vector-icons/Feather";
import * as Location from "expo-location";
import React, { useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Region } from "react-native-maps";

const DEFAULT_REGION: Region = {
  latitude: 6.5244,
  longitude: 3.3792,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

const map = () => {
  const mapRef = useRef<MapView>(null);
  const [marker, setMarker] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleMapPress = async (e: any) => {
    const coordinate = e.nativeEvent.coordinate;
    setMarker(coordinate);
    setLoading(true);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setAddress("Location permission denied");
        return;
      }

      const results = await Location.reverseGeocodeAsync(coordinate);
      if (results.length > 0) {
        const r = results[0];
        const parts = [r.street, r.district, r.subregion, r.city].filter(
          Boolean,
        );
        setAddress(parts.join(", "));
      } else {
        setAddress("Unknown location");
      }
    } catch (err) {
      console.log(err); // check what the actual error is
      setAddress("Could not fetch address");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={DEFAULT_REGION}
        onPress={handleMapPress}
      >
        {marker && <Marker coordinate={marker} />}
      </MapView>

      <View style={styles.searchBar}>
        <Feather name="search" size={24} color={Colors.primary[700]} />
        <ThemedTextInput
          placeholder="Search Location"
          placeholderTextColor={Colors.grayNeutral[400]}
          style={[TextStyles.p3Regular, { color: Colors.grayNeutral[800] }]}
        />
      </View>

      <View style={styles.bottomSheet}>
        <View style={styles.locationCard}>
          <Text style={styles.heading}>Location Details</Text>
          <View style={styles.locationRow}>
            <View style={styles.iconContainer}>
              <Feather name="map-pin" size={24} color={Colors.primary[700]} />
            </View>
            {loading ? (
              <ActivityIndicator color={Colors.primary[700]} />
            ) : (
              <Text style={styles.subheading}>
                {address ?? "Tap anywhere on the map to select a location"}
              </Text>
            )}
          </View>
        </View>

        <ThemedButton
          variant={{ size: "large", type: "primary" }}
          text="Choose location"
          customStyles={styles.chooseButton}
        />
      </View>
    </View>
  );
};

export default map;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBar: {
    position: "absolute",
    top: 70,
    left: "5%",
    right: "5%",
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.white,
    borderRadius: 12,
    height: 50,
    borderWidth: 1,
    borderColor: Colors.gray[300],
  },
  bottomSheet: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: "center",
    gap: 24,
    paddingBottom: 30,
  },
  locationCard: {
    gap: 12,
    padding: 16,
    backgroundColor: Colors.white,
    borderRadius: 10,
    width: "90%",
  },
  locationRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  iconContainer: {
    width: 44,
    height: 44,
    justifyContent: "center",
    backgroundColor: Colors.primary[100],
    borderRadius: 31,
    alignItems: "center",
  },
  heading: {
    ...TextStyles.h5SemiBold,
    color: Colors.grayNeutral[800],
  },
  subheading: {
    ...TextStyles.p3Regular,
    color: Colors.grayNeutral[400],
    maxWidth: 239,
  },
  chooseButton: {
    width: "90%",
  },
});
