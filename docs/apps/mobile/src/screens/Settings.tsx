import React from 'react';
import { View, Text, Button } from 'react-native';
import { useWallet } from '@wallet/core/react';
export default function Settings() {
  const { chain, setChain } = useWallet();
  return (
    <View style={{ padding: 16 }}>
      <Text>Current network: {chain}</Text>
      <Button title="Bitcoin" onPress={() => setChain('bitcoin')} />
      <Button title="Ethereum" onPress={() => setChain('ethereum')} />
      <Button title="Solana" onPress={() => setChain('solana')} />
      <Text>Enable Tor, explorer preferences, hardware wallet pairing in advanced settings.</Text>
    </View>
  );
}
