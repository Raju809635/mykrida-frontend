import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const StatsPanel = ({ matches, wins, medals }: { matches: number; wins: number; medals: number }): JSX.Element => (
  <View style={styles.wrap}>
    <Text>Matches: {matches}</Text>
    <Text>Wins: {wins}</Text>
    <Text>Medals: {medals}</Text>
  </View>
);

const styles = StyleSheet.create({
  wrap: { padding: 12, backgroundColor: '#F9FAFB', borderRadius: 10, gap: 4 }
});
