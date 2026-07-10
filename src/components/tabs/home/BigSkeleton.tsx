import Skeleton from "@/components/general/Skeleton";
import React from "react";
import { View, ViewStyle } from "react-native";

export const BigSkeleton = ({
  width = 240,
}: {
  width?: ViewStyle["width"];
}) => (
  <View style={{ width, gap: 8 }}>
    <Skeleton height={140} borderRadius={16} />
    <Skeleton height={14} width="70%" />
    <Skeleton height={12} width="50%" />
  </View>
);

export const LocationSkeleton = () => (
  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
    <Skeleton width={80} height={62} borderRadius={6} />
    <Skeleton width={60} height={14} />
  </View>
);
