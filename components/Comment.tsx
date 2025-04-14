import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {Avatar} from './Avatar';

export function Comment({content, onDeleteComment}) {
  const [likeCount, setLikeCount] = useState(0);

  function handleDeleteComment() {
    onDeleteComment(content);
  }

  function handleLikeComment() {
    setLikeCount(state => state + 1);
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
              <Icon name="trash-2" size={20} color="#8d8d99" />
            </TouchableOpacity>
          </View>

          <Text style={styles.text}>{content}</Text>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            onPress={handleLikeComment}
            style={styles.applaudButton}>
            <Icon name="thumbs-up" size={18} color="#8d8d99" />
            <Text style={styles.applaudText}>
              Aplaudir <Text style={styles.dot}>•</Text> {likeCount}
            </Text>
          </TouchableOpacity>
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
  footer: {
    marginTop: 12,
  },
  applaudButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  applaudText: {
    color: '#8d8d99',
    fontSize: 14,
    marginLeft: 6,
  },
  dot: {
    fontWeight: 'bold',
  },
});
