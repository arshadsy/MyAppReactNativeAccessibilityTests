import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Modal'>;

export default function ModalScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Modal Screen</Text>
      <Text>This is a modal! Tap below to close it.</Text>

      <Button title="Close" onPress={() => navigation.goBack()} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  header: { fontSize: 24, marginBottom: 20 },
});
