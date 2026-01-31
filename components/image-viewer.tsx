import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

export default function ImageViewer({ src }: { src: string }) {
  return (
    <Image
      source={{
        uri: src,
      }}
      style={styles.imageStyle}
    />
  );
}

const styles = StyleSheet.create({
  imageStyle: {
    width: 320,
    height: 440,
    borderRadius: 16,
  },
});
