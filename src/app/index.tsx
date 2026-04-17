import ThemedButton from "@components/general/Button";
import SafeAvoidingView from "@components/general/SafeAvoidingView";
import { Colors, TextStyles } from "@constants/Tokens";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const contentWidth = Dimensions.get("window").width - 40;

const pages = [
  {
    title1: "Find the ",
    title2: "perfect place",
    title3: " for your future house",
    subtitle:
      "find the best place for your dream house with your family and loved ones",
  },
  {
    title1: "Fast sell your property in just ",
    title2: "one click",
    title3: "",
    subtitle: "Simplify the property sales process with just your smartphone",
  },
  {
    title1: "find your ",
    title2: "dream home",
    title3: " with us",
    subtitle:
      "Just search and select your favorite property you want to locate",
  },
];

const Index = () => {
  const navigation = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const srcMap = [
    require("@assets/images/onboard-img0.png"),
    require("@assets/images/onboard-img1.png"),
    require("@assets/images/onboard-img2.png"),
  ];

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const index = Math.round(x / contentWidth);
    setActiveIndex(index);
  };

  const handleNext = () => {
    if (activeIndex < pages.length - 1) {
      scrollRef.current?.scrollTo({
        x: (activeIndex + 1) * contentWidth,
        animated: true,
      });
    } else {
      navigation.push(`/(auth)?page=${encodeURIComponent("login")}`);
    }
  };

  const handleSkip = () => {
    scrollRef.current?.scrollTo({
      x: (pages.length - 1) * contentWidth,
      animated: true,
    });
  };

  return (
    <SafeAvoidingView
      safeAreaStyle={styles.container}
      edges={["top", "bottom"]}
    >
      <View style={{ height: 50 }}>
        {activeIndex !== pages.length - 1 && (
          <ThemedButton
            variant={{ size: "medium", type: "secondary" }}
            customStyles={[
              {
                minWidth: 57,
                maxWidth: 75,
                height: 50,
                borderRadius: 24,
                borderColor: Colors.grayNeutral[200],
                alignSelf: "flex-end",
              },
            ]}
            action={handleSkip}
          >
            <Text
              style={[TextStyles.p4Regular, { color: Colors.grayNeutral[600] }]}
            >
              Skip
            </Text>
          </ThemedButton>
        )}
      </View>
      <View style={{ flex: 1, justifyContent: "flex-end", gap: 32 }}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={{ flexGrow: 0 }}
        >
          {pages.map((page, index) => (
            <View key={index} style={{ gap: 54, width: contentWidth }}>
              <Image source={srcMap[index]} style={styles.image} />
              <View style={styles.textContent}>
                <Text style={[TextStyles.h4Regular, { textAlign: "center" }]}>
                  {page.title1}
                  <Text style={TextStyles.h4SemiBold}>{page.title2}</Text>
                  {page.title3}
                </Text>
                <Text
                  style={[
                    TextStyles.p4Regular,
                    { textAlign: "center", color: Colors.grayNeutral[400] },
                  ]}
                >
                  {page.subtitle}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
        <View style={styles.bottomContent}>
          <View style={styles.indicatorContainer}>
            {pages.map((_, i) => (
              <View
                key={i}
                style={
                  i === activeIndex
                    ? styles.activeIndicator
                    : styles.normalIndicator
                }
              />
            ))}
          </View>
          <ThemedButton
            variant={{ size: "large", type: "primary" }}
            action={handleNext}
            text={activeIndex === pages.length - 1 ? "Get Started" : "Next"}
          />
        </View>
      </View>
    </SafeAvoidingView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    backgroundColor: Colors.gray[25],
    padding: 20,
    justifyContent: "space-between",
    flex: 1,
    width: "100%",
  },
  textContent: {
    width: 260,
    gap: 16,
    alignSelf: "center",
    justifyContent: "center",
  },
  image: {
    width: 232,
    height: 300,
    alignSelf: "center",
  },
  bottomContent: {
    paddingBottom: 48,
    gap: 54,
  },
  indicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  normalIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.grayNeutral[300],
  },
  activeIndicator: {
    width: 28,
    height: 10,
    borderRadius: 16,
    backgroundColor: Colors.primary[600],
  },
});
