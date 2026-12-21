import { Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'black' }}>
      <Text style={{ fontSize: 34, fontWeight: 'bold', color: 'white' }}>Study Quest ⚔️</Text>
      <Text style={{ color: 'white' }}>Welcome hero</Text>
    </View>
  );
}