import React from 'react';
import {Image, View, StyleSheet} from 'react-native';

export function Avatar({src, hasBorder = true}) {
  if (hasBorder) {
    return (
      <View style={styles.avatarWithBorder}>
        <Image source={{uri: src}} style={styles.avatar} />
      </View>
    );
  }

  return <Image source={{uri: src}} style={styles.avatar} />;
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
});
