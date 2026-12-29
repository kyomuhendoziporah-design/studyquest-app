import { ImageBackground, Pressable, Text } from 'react-native';
import { useRouter } from 'expo-router';

export default function Opening() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require('../../assets/images/opening.png')}
      resizeMode="cover"
      style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}
    >
      <Pressable onPress={() => router.push('/home')}>
        <Text style={{ color: 'white', fontSize: 22, marginBottom: 20 }}>Tap to begin</Text>
      </Pressable>
    </ImageBackground>
  );
}