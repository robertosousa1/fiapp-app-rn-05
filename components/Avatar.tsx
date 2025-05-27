import React, {useState} from 'react';
import {Image, View, StyleSheet, Text} from 'react-native';

export function Avatar({src, hasBorder = true}) {
  const [error, setError] = useState(false);

  const content = error ? (
    <View style={[styles.avatar, styles.fallback]}>
      <Text style={styles.fallbackText}>404</Text>
    </View>
  ) : (
    <Image
      source={{uri: src}}
      style={styles.avatar}
      onError={() => setError(true)}
    />
  );

  return hasBorder ? (
    <View style={styles.avatarWithBorder}>{content}</View>
  ) : (
    content
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 8,
  },
  avatarWithBorder: {
    width: 60,
    height: 60,
    borderRadius: 8,
    borderWidth: 4,
    borderColor: '#202024',
    backgroundColor: '#202024',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallback: {
    backgroundColor: '#8d8d99',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
