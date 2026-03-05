import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const ProfileHeader = ({ name, sports }: { name: string; sports: string[] }): JSX.Element => (
  <View style={styles.wrap}>
    <Text style={styles.name}>{name}</Text>
    <Text style={styles.meta}>{sports.join(' • ')}</Text>
  </View>
);

const styles = StyleSheet.create({
  wrap: { padding: 16, backgroundColor: '#0B3C5D', borderRadius: 12 },
  name: { color: '#fff', fontWeight: '700', fontSize: 20 },
  meta: { color: '#D9E2EC', marginTop: 6 }
});
