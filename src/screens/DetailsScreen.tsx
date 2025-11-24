import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export default function DetailsScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Details Screen</Text>

      <Text style={styles.description}>
        This is a simple details page with some placeholder content.
      </Text>

      <Button 
        title="Go Back" 
        onPress={() => navigation.goBack()} 
      />

      <View style={{ marginTop: 20 }}>
        <Button 
          title="Another Button (Does Nothing)" 
          onPress={() => {}} 
        />
      </View>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, marginBottom: 20 },
  description: { fontSize: 16, marginBottom: 20 },
});
