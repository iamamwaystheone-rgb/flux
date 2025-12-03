import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
export default function PortfolioScreen() {
  const [prices, setPrices] = useState<{ BTC?: number; ETH?: number; SOL?: number }>({});
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { fetch('http://localhost:4300/prices').then(r => r.json()).then(setPrices).catch(() => {}); }, []);
  useEffect(() => { setItems([{ chain: 'bitcoin', symbol: 'BTC', amount: 0.0123 },{ chain: 'ethereum', symbol: 'ETH', amount: 0.845 },{ chain: 'solana', symbol: 'SOL', amount: 10.2 }]); }, []);
  return (
    <ScrollView style={{ padding: 16 }}>
      <Text>Prices (CAD conv): BTC {prices.BTC ?? '-'} | ETH {prices.ETH ?? '-'} | SOL {prices.SOL ?? '-'}</Text>
      {items.map((it, i) => (
        <View key={i} style={{ marginTop: 12 }}>
          <Text>{it.symbol}: {it.amount}</Text>
          <Text>Estimated CAD: {(prices[it.symbol] ?? 0) ? ((prices[it.symbol] as number) * it.amount).toFixed(2) : '-'}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
