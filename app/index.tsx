import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import FeedScreen from '../screens/FeedScreen';

export default function Layout() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FeedScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
});
