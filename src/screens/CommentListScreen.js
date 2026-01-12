import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import styles from '../styles/globalStyles';
import { openDB } from '../database/database';

export default function CommentListScreen({ navigation }) {
  const [comments, setComments] = useState([]);

  const loadComments = async () => {
    const db = await openDB();
    const result = await db.getAllAsync('SELECT * FROM comments');
    setComments(result);
  };

  useEffect(() => {
    const unsub = navigation.addListener('focus', loadComments);
    return unsub;
  }, [navigation]);

  const deleteComment = async (id) => {
    const db = await openDB();
    await db.runAsync('DELETE FROM comments WHERE id=?', [id]);
    loadComments();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>💬 Commentaires</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('AddComment')}
      >
        <Text style={styles.buttonText}>Ajouter commentaire</Text>
      </TouchableOpacity>

      <FlatList
        data={comments}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>👤 {item.author}</Text>
            <Text>{item.content}</Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => navigation.navigate('EditComment', { comment: item })}
              >
                <Text style={styles.buttonText}>Modifier</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dangerButton}
                onPress={() => deleteComment(item.id)}
              >
                <Text style={styles.buttonText}>Supprimer</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
