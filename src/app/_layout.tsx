import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';

export default function RootLayout() {
  const [showStack, setShowStack] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowStack(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!showStack) {
    return (
      <View style={styles.entryScreen}>
        <ImageBackground
          source={require('../assets/images/homebackground.png')}
          style={styles.entryBackground}
          imageStyle={{ opacity: 0.8 }}
        >
          <View style={styles.entryOverlay} />
          <Text style={styles.entryTitle}>Training App</Text>
        </ImageBackground>
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

const styles = StyleSheet.create({
  entryScreen: {
    flex: 1,
    backgroundColor: '#000000',
  },
  entryBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  entryOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  entryTitle: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    zIndex: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
  },
});
