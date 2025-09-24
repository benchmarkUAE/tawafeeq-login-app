import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function ResultScreen({ route }: any) {
  const { data } = route.params;
  return (
    <ScrollView style={{ padding: 20 }}>
      <Text selectable>{JSON.stringify(data, null, 2)}</Text>
    </ScrollView>
  );
}
