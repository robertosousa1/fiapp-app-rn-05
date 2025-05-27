import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Avatar} from './Avatar';

export function Comment({content, onDeleteComment}) {
  function handleDeleteComment() {
    onDeleteComment(content);
  }

  return (
    <View style={styles.comment}>
      <Avatar src="https://github.com/robertosousa1.png" hasBorder={false} />

      <View style={styles.commentBox}>
        <View style={styles.commentContent}>
          <View style={styles.header}>
            <View style={styles.authorAndTime}>
              <Text style={styles.author}>Roberto Alves</Text>
              <Text style={styles.time}>Cerca de 1h atrás</Text>
            </View>

            <TouchableOpacity onPress={handleDeleteComment}>
              <Text style={styles.deleteText}>Excluir</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.text}>{content}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  comment: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  commentBox: {
    flex: 1,
  },
  commentContent: {
    backgroundColor: '#29292e',
    borderRadius: 8,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  authorAndTime: {
    flexDirection: 'column',
  },
  author: {
    color: '#e1e1e6',
    fontSize: 14,
    fontWeight: 'bold',
  },
  time: {
    fontSize: 12,
    color: '#8d8d99',
    marginTop: 2,
  },
  text: {
    color: '#c4c4cc',
    fontSize: 14,
    marginTop: 8,
  },
  deleteText: {
    color: '#f75a68',
    fontSize: 14,
  },
});
