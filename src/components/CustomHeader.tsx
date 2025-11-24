import React, { useRef, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

interface Props {
  navigation: NativeStackNavigationProp<any>;
}

export default function CustomHeader({ navigation }: Props) {

  // Automatically focus the back button when the header mounts


  return (
    <View style={styles.header}>
      <Pressable
        onPress={() => navigation.goBack()}
        focusable={true}
      >
        <Text style={styles.text}>Back</Text>
      </Pressable>

      <Text style={styles.title}>Modal</Text>

      {/* filler to push title center */}
      <View style={{ width: 60 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 56,
    backgroundColor: '#eee',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  button: {
    padding: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
  },
  buttonFocused: {
    backgroundColor: 'dodgerblue',
  },
  text: {
    fontSize: 16,
    color: 'black',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
});
