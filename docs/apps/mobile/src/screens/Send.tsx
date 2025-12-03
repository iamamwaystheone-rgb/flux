import React, { useState } from 'react';
import { View, TextInput, Text, Button } from 'react-native';
import { useWallet } from '@wallet/core/react';
import { verifyAddress, explorerLinksFor } from '@wallet/explorers';
import { sendTransaction } from '@wallet/core/tx';

export default function SendScreen() {
  const { account, chain } = useWallet();
  const [to, setTo] = useState(''); const [amount, setAmount] = useState('');
  const [speed, setSpeed] = useState<'fast' | 'normal' | 'eco'>('normal');
  const [preview, setPreview] = useState<any>(null);

  async function onSend() {
    const valid = verifyAddress(to, chain);
    if (!valid.ok) return setPreview({ error: valid.error });
    const res = await sendTransaction({ chain, account, to, amount, speed });
    if (res.error) setPreview({ error: res.error });
    else setPreview({ txid: res.txid || res.hash || res.signature, links: explorerLinksFor({ chain, txid: res.txid || res.hash || res.signature }) });
  }

  return (
    <View style={{ padding: 16 }}>
      <Text>Send on {chain}</Text>
      <TextInput placeholder="Recipient address" value={to} onChangeText={setTo} />
      <TextInput placeholder="Amount" value={amount} onChangeText={setAmount} keyboardType="numeric" />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Button title="Eco" onPress={() => setSpeed('eco')} />
        <Button title="Normal" onPress={() => setSpeed('normal')} />
        <Button title="Fast" onPress={() => setSpeed('fast')} />
      </View>
      <Button title="Send" onPress={onSend} />
      {preview && (
        <View style={{ marginTop: 12 }}>
          {preview.error && <Text style={{ color: 'red' }}>{preview.error}</Text>}
          {preview.txid && <Text>TxID: {preview.txid}</Text>}
        </View>
      )}
    </View>
  );
}
