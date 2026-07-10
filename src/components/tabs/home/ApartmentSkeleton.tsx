import Skeleton from "@/components/general/Skeleton";
import { Colors } from "@/constants/Tokens";
import { StyleSheet, View } from "react-native";

export const ApartmentSkeleton = () => (
  <View style={styles.container}>
    <Skeleton width={80} height={62} borderRadius={6} />

    <View style={{ gap: 6, flex: 1 }}>
      {/* row 1: title + favorite icon space */}
      <View style={styles.row}>
        <Skeleton height={14} width="70%" />
      </View>

      {/* row 2: location */}
      <View style={styles.row}>
        <Skeleton height={12} width="45%" />
      </View>

      {/* row 3: price + rating */}
      <View style={[styles.row, { justifyContent: "space-between" }]}>
        <Skeleton height={12} width="35%" />
        <Skeleton height={12} width={30} />
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.gray[200],
    paddingBottom: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
});
