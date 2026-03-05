import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const SportsTimeline = ({ items }: { items: string[] }): JSX.Element => (
  <View style={styles.wrap}>
    {items.map((item) => (
      <Text key={item} style={styles.item}>• {item}</Text>
    ))}
  </View>
);

const styles = StyleSheet.create({
  wrap: { padding: 12, backgroundColor: '#F7FAFC', borderRadius: 10, gap: 6 },
  item: { color: '#1F2937' }
});
