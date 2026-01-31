import { StyleSheet, Text, View } from 'react-native';

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.baseText}>this is about screen, fuck face!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0D0D0D',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  baseText: {
    color: '#fff',
  },
});
