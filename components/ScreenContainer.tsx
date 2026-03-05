import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export const ScreenContainer = ({ title }: { title: string }): JSX.Element => (
  <SafeAreaView style={styles.safe}>
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
    </View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  wrap: { padding: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#111827' }
});
