import React from 'react';
import { View, Text, FlatList, Button, StyleSheet, TextInput } from 'react-native';

import { CompositeNavigationProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

import { RootStackParamList } from '../navigation/RootNavigator';
import { TabParamList } from '../navigation/TabNavigator';

type HomeNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type Props = {
  navigation: HomeNavProp;
};

export default function HomeScreen({ navigation }: Props) {
  const data = [
    { id: '1', title: 'Item 1' },
    { id: '2', title: 'Item 2' },
    { id: '3', title: 'Item 3' },
    { id: '4', title: 'Item 4' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Home Screen</Text>

      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TextInput>{item.title}</TextInput>
            <Button title="Press Me" onPress={() => {}} />
          </View>
        )}
      />

      <Button title="Go to Details" onPress={() => navigation.navigate('Details')} />

      <View style={{ marginTop: 10 }}>
        <Button title="Open Modal" onPress={() => navigation.navigate('Modal')} />
      </View>
      <Text>{Date().toString().substring(16,24)}</Text>
    </View>
  );
}
        
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, marginBottom: 20 },
  item: {
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#eee',
    borderRadius: 6,
  },
});
