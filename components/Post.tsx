import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import {parseISO, formatDistanceToNow} from 'date-fns';
import ptBR from 'date-fns/locale/pt-BR';
import {Avatar} from './Avatar';
import {Comment} from './Comment';

export function Post({post}) {
  const [comments, setComments] = useState(['Que interessante!']);
  const [newCommentText, setNewCommentText] = useState('');

  const publishedDate = parseISO(post.publishedAt);
  const publishedDateRelativeToNow = formatDistanceToNow(publishedDate, {
    locale: ptBR,
    addSuffix: true,
  });

  function handleCreateNewComment() {
    if (newCommentText.trim().length === 0) return;
    setComments([...comments, newCommentText.trim()]);
    setNewCommentText('');
  }

  function deleteComment(commentToDelete) {
    setComments(prev => prev.filter(comment => comment !== commentToDelete));
  }

  return (
    <View style={styles.post}>
      <View style={styles.header}>
        <View style={styles.author}>
          <Avatar src={post.author.avatarUrl} />
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>{post.author.name}</Text>
            <Text style={styles.authorRole}>{post.author.role}</Text>
          </View>
        </View>
        <Text style={styles.time}>{publishedDateRelativeToNow}</Text>
      </View>

      <View style={styles.content}>
        {post.content.map((line, index) =>
          line.type === 'paragraph' ? (
            <Text key={index} style={styles.paragraph}>
              {line.content}
            </Text>
          ) : (
            <Text key={index} style={styles.link}>
              {line.content}
            </Text>
          ),
        )}
      </View>

      <View style={styles.commentForm}>
        <Text style={styles.feedbackTitle}>Deixe seu feedback</Text>
        <TextInput
          style={styles.textArea}
          multiline
          placeholder="Deixe um comentário"
          placeholderTextColor="#8d8d99"
          value={newCommentText}
          onChangeText={setNewCommentText}
        />
        <TouchableOpacity
          style={[
            styles.button,
            newCommentText.trim() === '' && styles.buttonDisabled,
          ]}
          disabled={newCommentText.trim() === ''}
          onPress={handleCreateNewComment}>
          <Text style={styles.buttonText}>Publicar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={comments}
        keyExtractor={item => item}
        renderItem={({item}) => (
          <Comment content={item} onDeleteComment={deleteComment} />
        )}
        contentContainerStyle={styles.commentList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  post: {
    backgroundColor: '#202024',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  authorInfo: {
    marginLeft: 12,
    flex: 1,
  },
  authorName: {
    color: '#e1e1e6',
    fontWeight: 'bold',
    fontSize: 16,
  },
  authorRole: {
    color: '#8d8d99',
    fontSize: 12,
    flexShrink: 1,
    flexWrap: 'wrap',
    maxWidth: '100%',
  },
  time: {
    color: '#8d8d99',
    fontSize: 12,
    marginLeft: 8,
  },
  content: {
    marginTop: 8,
  },
  paragraph: {
    color: '#c4c4cc',
    fontSize: 15,
    marginBottom: 8,
    lineHeight: 22,
  },
  link: {
    color: '#fc3b98',
    fontSize: 15,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  commentForm: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#323238',
    paddingTop: 16,
  },
  feedbackTitle: {
    color: '#e1e1e6',
    marginBottom: 8,
    fontSize: 16,
  },
  textArea: {
    backgroundColor: '#121214',
    borderRadius: 6,
    padding: 12,
    color: '#e1e1e6',
    height: 100,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#323238',
  },
  button: {
    marginTop: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#c32471',
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#8d8d99',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  commentList: {
    marginTop: 16,
  },
});
