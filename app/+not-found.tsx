import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.baseText}>This page does not exists!</Text>
      <Link href="/" style={styles.button}>
        Go back to home screen
      </Link>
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
    color: 'red',
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: 'red',
    color: '#fff',
    textAlign: 'center',
    marginTop: 8,
  },
});
