import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Achievement } from '../types';

export const AchievementCard = ({ achievement }: { achievement: Achievement }): JSX.Element => (
  <View style={styles.card}>
    <Text style={styles.title}>{achievement.title}</Text>
    <Text>{achievement.issuer}</Text>
    <Text style={styles.date}>{achievement.date}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: { padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 8 },
  title: { fontWeight: '700', color: '#0F172A' },
  date: { color: '#6B7280' }
});
