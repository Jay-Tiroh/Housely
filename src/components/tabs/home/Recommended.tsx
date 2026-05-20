import Heart from "@/assets/icons/heart.svg";
import { Colors, TextStyles } from "@/constants/Tokens";
import Feather from "@expo/vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type CardProps = {
  title: string;
  location: string;
  price: number;
  imageSrc: ReturnType<typeof require>;
};
const Card = ({ title, location, price, imageSrc }: CardProps) => {
  return (
    <ImageBackground
      source={imageSrc}
      style={styles.card}
      imageStyle={styles.image}
    >
      {/* content */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: Colors.white,
          borderRadius: 8,
          paddingHorizontal: 8,
          paddingVertical: 6,
          width: 80,
          alignSelf: "flex-end",
        }}
      >
        <Text
          style={[
            TextStyles.label4Bold,
            {
              color: Colors.primary[700],
            },
          ]}
        >
          $310
        </Text>
        <Text
          style={[
            TextStyles.label5Regular,
            {
              color: Colors.grayNeutral[400],
            },
          ]}
        >
          /month
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        <View
          style={{
            gap: 2,
          }}
        >
          <Text
            style={[
              TextStyles.p2SemiBold,
              {
                color: Colors.white,
              },
            ]}
          >
            Ayana Homestay
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Feather name="map-pin" size={16} color={Colors.grayNeutral[300]} />
            <Text
              style={[
                TextStyles.p4Regular,
                {
                  color: Colors.grayNeutral[300],
                },
              ]}
            >
              Imogiri, Yogyakarta
            </Text>
          </View>
        </View>
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 20,
            backgroundColor: Colors.white,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Heart
            color={Colors.white}
            fill={Colors.error[500]}
            width={16}
            style={{ marginLeft: 0.8, marginTop: 1 }}
          />
        </View>
      </View>

      <LinearGradient
        colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.7)"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
    </ImageBackground>
  );
};

const RecommendedSection = () => {
  const srcMap = [
    require("@/assets/images/home/rec-img1.png"),
    require("@/assets/images/home/rec-img2.png"),
  ] as const;
  const data = [
    {
      title: "Ayana Homestay",
      location: "Imogiri, Yogyakarta",
      price: 310,
      imageSrc: require("@/assets/images/home/rec-img1.png"),
    },
    {
      title: "Bali Komang Guesthouse",
      location: "Nusa Penida, Bali",
      price: 310,
      imageSrc: require("@/assets/images/home/rec-img2.png"),
    },
  ];
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          style={[
            TextStyles.p2SemiBold,
            {
              color: Colors.grayNeutral[800],
            },
          ]}
        >
          Recommended
        </Text>
        <Text
          style={[
            TextStyles.label4Medium,
            {
              color: Colors.primary[700],
            },
          ]}
        >
          See all
        </Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 16 }}
      >
        {data.map((src, index) => (
          <Card
            key={index}
            title={src.title}
            price={src.price}
            location={src.location}
            imageSrc={src.imageSrc}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default RecommendedSection;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  card: {
    width: 224,
    height: 164,
    overflow: "hidden",
    position: "relative",
    borderRadius: 16,
    padding: 16,
    justifyContent: "space-between",
  },
  image: {
    borderRadius: 16,
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    right: 0,
  },
});
