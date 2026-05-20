import ThemedButton from "@/components/general/Button";
import { Colors, TextStyles } from "@/constants/Tokens";
import Feather from "@expo/vector-icons/Feather";
import * as Location from "expo-location";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker, Region } from "react-native-maps";

const GOOGLE_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

const DEFAULT_REGION: Region = {
  latitude: 6.5244,
  longitude: 3.3792,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

type Suggestion = {
  place_id: string;
  description: string;
};

const Map = () => {
  const mapRef = useRef<MapView>(null);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [marker, setMarker] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  // ✅ Request permissions once on mount — removes the delay on map press
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissionGranted(status === "granted");
    })();
  }, []);

  const reverseGeocode = useCallback(
    async (coordinate: { latitude: number; longitude: number }) => {
      if (!permissionGranted) {
        setAddress("Location permission denied");
        return;
      }
      setLoading(true);
      try {
        const results = await Location.reverseGeocodeAsync(coordinate);
        if (results.length > 0) {
          const r = results[0];
          const parts = [r.street, r.district, r.subregion, r.city].filter(
            Boolean,
          );
          setAddress(parts.join(", ") || "Unknown location");
        } else {
          setAddress("Unknown location");
        }
      } catch {
        setAddress("Could not fetch address");
      } finally {
        setLoading(false);
      }
    },
    [permissionGranted],
  );

  const handleMapPress = useCallback(
    (e: any) => {
      const coordinate = e.nativeEvent.coordinate;
      setMarker(coordinate);
      setSuggestions([]);
      setSearchQuery("");
      reverseGeocode(coordinate);
    },
    [reverseGeocode],
  );

  // ✅ Debounced autocomplete fetch
  const fetchSuggestions = useCallback((text: string) => {
    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    if (text.length < 3) {
      setSuggestions([]);
      return;
    }

    setSearchLoading(true);
    searchTimeout.current = setTimeout(async () => {
      try {
        const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
          text,
        )}&key=${GOOGLE_API_KEY}&language=en`;

        const res = await fetch(url);
        const data = await res.json();

        if (data.status === "OK") {
          setSuggestions(
            data.predictions.map((p: any) => ({
              place_id: p.place_id,
              description: p.description,
            })),
          );
        } else {
          setSuggestions([]);
        }
      } catch {
        setSuggestions([]);
      } finally {
        setSearchLoading(false);
      }
    }, 400);
  }, []);

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
    fetchSuggestions(text);
  };

  // ✅ On suggestion select: fetch place coordinates and move map
  const handleSelectSuggestion = async (suggestion: Suggestion) => {
    setSuggestions([]);
    setSearchQuery(suggestion.description);
    setLoading(true);

    try {
      const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${suggestion.place_id}&fields=geometry,formatted_address&key=${GOOGLE_API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.status === "OK") {
        const { lat, lng } = data.result.geometry.location;
        const coordinate = { latitude: lat, longitude: lng };

        setMarker(coordinate);
        setAddress(data.result.formatted_address);

        mapRef.current?.animateToRegion(
          {
            ...coordinate,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          },
          600,
        );
      }
    } catch {
      setAddress("Could not load location");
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

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Feather name="search" size={20} color={Colors.primary[700]} />
          <TextInput
            value={searchQuery}
            onChangeText={handleSearchChange}
            placeholder="Search Location"
            placeholderTextColor={Colors.grayNeutral[400]}
            style={[
              TextStyles.p3Regular,
              styles.searchInput,
              { color: Colors.grayNeutral[800] },
            ]}
          />
          {searchLoading && (
            <ActivityIndicator size="small" color={Colors.primary[700]} />
          )}
          {searchQuery.length > 0 && !searchLoading && (
            <TouchableOpacity
              onPress={() => {
                setSearchQuery("");
                setSuggestions([]);
              }}
            >
              <Feather name="x" size={18} color={Colors.grayNeutral[400]} />
            </TouchableOpacity>
          )}
        </View>

        {/* Suggestions Dropdown */}
        {suggestions.length > 0 && (
          <FlatList
            data={suggestions}
            keyExtractor={(item) => item.place_id}
            style={styles.suggestionsList}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item, index }) => (
              <TouchableOpacity
                style={[
                  styles.suggestionItem,
                  index < suggestions.length - 1 && styles.suggestionBorder,
                ]}
                onPress={() => handleSelectSuggestion(item)}
              >
                <Feather
                  name="map-pin"
                  size={14}
                  color={Colors.primary[700]}
                  style={{ marginTop: 2 }}
                />
                <Text
                  style={[
                    TextStyles.p3Regular,
                    { color: Colors.grayNeutral[700], flex: 1 },
                  ]}
                  numberOfLines={2}
                >
                  {item.description}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>

      {/* Bottom Sheet */}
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

export default Map;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    position: "absolute",
    top: 70,
    left: "5%",
    right: "5%",
    zIndex: 10,
  },
  searchBar: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: Colors.white,
    borderRadius: 12,
    height: 50,
    borderWidth: 1,
    borderColor: Colors.gray[300],
  },
  searchInput: {
    flex: 1,
    height: "100%",
  },
  suggestionsList: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginTop: 4,
    borderWidth: 1,
    borderColor: Colors.gray[200],
    maxHeight: 220,
    // Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  suggestionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  suggestionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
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
