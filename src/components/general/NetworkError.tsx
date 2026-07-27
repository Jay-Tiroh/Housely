import React, { useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import LottieView from 'lottie-react-native';
import { Colors, TextStyles } from '@/constants/Tokens';


interface NetworkErrorProps {
  onRetry: () => void;
  title?: string;
  message?: string;
  refetching?: boolean; // Optional prop to indicate if a refetch is in progress
}

export default function NetworkError({
  onRetry,
  title = "Connection Error",
  message = "We couldn't connect to the server. Please check your internet connection and try again.",
  refetching = true,
}: NetworkErrorProps) {

  const animationRef = useRef<LottieView>(null);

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

      <View style={styles.contentContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{message}</Text>

        <TouchableOpacity
          style={[styles.retryButton, refetching && styles.disabledButton]}
          onPress={onRetry}
          activeOpacity={0.8}
          disabled={refetching}
        >
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 24,
    backgroundColor: Colors.gray[25], // Ensures the screen doesn't look transparent
  },
  animation: {
    width: '70%',
    minHeight: 250,
  },
  contentContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  title: {
    ...TextStyles.h5Medium,
    marginBottom: 8,
    color: Colors.gray[800]
  },
  description: {
    ...TextStyles.p4Regular,
    color: Colors.gray[600],
    textAlign: 'center',
    marginBottom: 22,

  },
  retryButton: {
    backgroundColor: Colors.primary[700],
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  disabledButton: {
    backgroundColor: Colors.gray[400],
  },
  retryText: {
    ...TextStyles.p4Medium,
    color:Colors.white,
  },
});
