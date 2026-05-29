import { StatusBar } from 'expo-status-bar';
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.kicker}>GYM WORK OUT</Text>
          <Text style={styles.title}>BEST TRAINING PROGRAMS</Text>
        </View>

        <View style={styles.grid}>
          <Pressable style={styles.card}>
            <ImageBackground source={require('../assets/images/abs.png')} style={styles.cardImage} imageStyle={styles.cardImageStyle}>
              <View style={styles.cardOverlay} />
              <Text style={styles.cardTitle}>Abs & core</Text>
            </ImageBackground>
          </Pressable>

          <Pressable style={styles.card}>
            <ImageBackground source={require('../assets/images/glutes.png')} style={styles.cardImage} imageStyle={styles.cardImageStyle}>
              <View style={styles.cardOverlay} />
              <Text style={styles.cardTitle}>Glutes</Text>
            </ImageBackground>
          </Pressable>

          <Pressable style={styles.card}>
            <ImageBackground source={require('../assets/images/cardio.png')} style={styles.cardImage} imageStyle={styles.cardImageStyle}>
              <View style={styles.cardOverlay} />
              <Text style={styles.cardTitle}>Cardio</Text>
            </ImageBackground>
          </Pressable>

          <Pressable style={styles.card}>
            <ImageBackground source={require('../assets/images/shoulders.png')} style={styles.cardImage} imageStyle={styles.cardImageStyle}>
              <View style={styles.cardOverlay} />
              <Text style={styles.cardTitle}>Shoulders</Text>
            </ImageBackground>
          </Pressable>

          <Pressable style={styles.card}>
            <ImageBackground source={require('../assets/images/chestandtriceps.png')} style={styles.cardImage} imageStyle={styles.cardImageStyle}>
              <View style={styles.cardOverlay} />
              <Text style={styles.cardTitle}>
                Chest & Triceps
              </Text>
            </ImageBackground>
          </Pressable>

          <Pressable style={styles.card}>
            <ImageBackground source={require('../assets/images/backandbiceps.png')} style={styles.cardImage} imageStyle={styles.cardImageStyle}>
              <View style={styles.cardOverlay} />
              <Text style={styles.cardTitle}>Back & Biceps</Text>
            </ImageBackground>
          </Pressable>

          <Pressable style={styles.card}>
            <ImageBackground source={require('../assets/images/legs.png')} style={styles.cardImage} imageStyle={styles.cardImageStyle}>
              <View style={styles.cardOverlay} />
              <Text style={styles.cardTitle}>Legs</Text>
            </ImageBackground>
          </Pressable>

          <Pressable style={styles.card}>
            <ImageBackground source={require('../assets/images/stretching.png')} style={styles.cardImage} imageStyle={styles.cardImageStyle}>
              <View style={styles.cardOverlay} />
              <Text style={styles.cardTitle}>Stretching</Text>
            </ImageBackground>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#232323',
  },
  content: {
    paddingTop: 44,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  kicker: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  title: {
    marginTop: 4,
    color: '#B6FF55',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
  card: {
    width: '48%',
    aspectRatio: 1.15,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: '#111',
  },
  cardImage: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  cardImageStyle: {
    borderRadius: 3,
  },
  cardOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  cardTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    paddingHorizontal: 20,
    paddingBottom: 14,
    textShadowColor: 'rgba(0,0,0,0.45)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    alignSelf: 'center'
  },
});
