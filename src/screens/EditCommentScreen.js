import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/globalStyles';
import { openDB } from '../database/database';

export default function EditCommentScreen({ route, navigation }) {
  const { comment } = route.params;

  const [author, setAuthor] = useState(comment.author);
  const [content, setContent] = useState(comment.content);

  const updateComment = async () => {
    const db = await openDB();
    await db.runAsync(
      'UPDATE comments SET author=?, content=? WHERE id=?',
      [author, content, comment.id]
    );
    navigation.goBack();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Modifier Commentaire</Text>

      <TextInput style={styles.input} value={author} onChangeText={setAuthor} />
      <TextInput style={styles.input} value={content} onChangeText={setContent} />

      <TouchableOpacity style={styles.button} onPress={updateComment}>
        <Text style={styles.buttonText}>Modifier</Text>
      </TouchableOpacity>
    </View>
  );
}
