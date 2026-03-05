import React from 'react';
import { Button, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export const CertificateUploader = ({ onSelect }: { onSelect: (uri: string) => void }): JSX.Element => {
  const pick = async (): Promise<void> => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
    if (!res.canceled && res.assets[0]?.uri) onSelect(res.assets[0].uri);
  };

  return (
    <View>
      <Button title="Upload Certificate" onPress={pick} />
    </View>
  );
};
