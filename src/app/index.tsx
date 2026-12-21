import { useState } from 'react';
import { Button, Text, View } from 'react-native';

export default function Home() {
  const [xp, setXp] = useState(0);
  const [message, setMessage] = useState(''); 
  const level = Math.floor(xp / 100) + 1;

  function completeQuest() {
    setXp(xp + 20);
    setMessage('Quest completed! +20 XP');
  }

  function Bossfight() {
    setXp(xp + 50);
    setMessage('Boss defeated! +50 XP');
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'black' }}>
      <Text style={{ fontSize: 34, fontWeight: 'bold', color: 'white' }}>Study Quest ⚔️</Text>
      <Text style={{ fontSize: 20, color: 'white' }}>Welcome hero</Text>
      <Text style={{ fontSize: 20, color: 'white' }}>Level: {level}</Text>
      <Text style={{ fontSize: 16, color: 'white' }}>{message}</Text>
      <Button title="Complete Quest" color="green" onPress={completeQuest} />
      <Button title="Boss Fight" color="red" onPress={Bossfight} />
    </View>
  );
}