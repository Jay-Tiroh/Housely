import React, { useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import LottieView from 'lottie-react-native';
import { Colors, TextStyles } from '@/constants/Tokens';

interface EmptyStateProps {
  title?: string;
  message?: string;
  actionText?: string;
  onAction?: () => void;
}

export default function EmptyState({
  title = "Nothing to see here",
  message = "We couldn't find any data. Check back later or try adjusting your filters.",
  actionText,
  onAction,
}: EmptyStateProps) {
  const animationRef = useRef<LottieView>(null);

  return (
    <View style={styles.container}>
      <LottieView
        ref={animationRef}
        source={require('@/assets/lotties/empty.json')}
        autoPlay
        loop={true}
        style={styles.animation}
        resizeMode="contain"
      />

      <View style={styles.contentContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{message}</Text>

        {/* Only renders the button if onAction and actionText are provided */}
        {onAction && actionText && (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={onAction}
            activeOpacity={0.8}
          >
            <Text style={styles.actionText}>{actionText}</Text>
          </TouchableOpacity>
        )}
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
    backgroundColor: Colors.gray[25],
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
    color: Colors.gray[800],
  },
  description: {
    ...TextStyles.p4Regular,
    color: Colors.gray[600],
    textAlign: 'center',
    marginBottom: 22,
  },
  actionButton: {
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
  actionText: {
    ...TextStyles.p4Medium,
    color: Colors.white,
  },
});
