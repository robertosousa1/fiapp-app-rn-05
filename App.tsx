import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  View,
  Text,
} from 'react-native';
import {io} from 'socket.io-client';
import {Post} from './components/Post';

const socket = io('https://simple-websocket-api-production.up.railway.app');

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    socket.on('listaPosts', data => {
      setPosts(data);
      setLoading(false);
    });

    socket.on('novoPost', post => {
      setPosts(prev => [post, ...prev]);
    });

    socket.on('postRemovido', idRemovido => {
      setPosts(prev => prev.filter(p => p.id !== idRemovido));
    });

    return () => {
      socket.off('listaPosts');
      socket.off('novoPost');
      socket.off('postRemovido');
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#fc3b98" />
          <Text style={styles.loaderText}>Carregando posts...</Text>
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={item => item.id.toString()}
          renderItem={({item}) => <Post post={item} />}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 10,
    fontSize: 16,
    color: '#c4c4cc',
  },
  list: {
    padding: 16,
  },
});
