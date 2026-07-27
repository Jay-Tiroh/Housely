import React, { useRef } from 'react';
import { StyleSheet, View, Button } from 'react-native';
import LottieView from 'lottie-react-native';

export default function LottieExample() {

  const animationRef = useRef<LottieView>(null);

  const triggerAnimation = () => {
    animationRef.current?.play(0, -1);
  };

  return (
    <View style={styles.container}>
      <LottieView
        ref={animationRef}
        source={require('@/assets/lotties/network-error.json')}
        autoPlay
        loop={true}
        style={styles.animation}
        resizeMode="contain"
      />

      <Button title="Replay Animation" onPress={triggerAnimation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  animation: {
    width: 250,
    height: 250,
  },
});
