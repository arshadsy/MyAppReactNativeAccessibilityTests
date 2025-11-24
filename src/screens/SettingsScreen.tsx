import React from 'react';
import { View, Text, StyleSheet, TextInput, Button } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings Screen</Text>
    <View style={{ marginBottom: 20 }}>
        <Text style={{ marginBottom: 5 }}>Username</Text>
        <TextInput
            style={{
                borderWidth: 1,
                borderColor: '#ccc',
                borderRadius: 5,
                padding: 10,
                marginBottom: 15,
            }}
            placeholder="Enter your username"
        />
        <Text style={{ marginBottom: 5 }}>Email</Text>
        <TextInput
            style={{
                borderWidth: 1,
                borderColor: '#ccc',
                borderRadius: 5,
                padding: 10,
                marginBottom: 15,
            }}
            placeholder="Enter your email"
            keyboardType="email-address"
        />
    </View>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Button title="Save" onPress={() => {}} />
        <Button title="Cancel" onPress={() => {}} color="#888" />
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, marginBottom: 10 },
});
