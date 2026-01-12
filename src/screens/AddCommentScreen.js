import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/globalStyles';
import { openDB } from '../database/database';

export default function AddCommentScreen({ navigation }) {
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const addComment = async () => {
    const db = await openDB();
    await db.runAsync(
      'INSERT INTO comments (author, content) VALUES (?, ?)',
      [author, content]
    );
    navigation.goBack();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Ajouter Commentaire</Text>

      <TextInput style={styles.input} placeholder="Auteur" value={author} onChangeText={setAuthor} />
      <TextInput style={styles.input} placeholder="Commentaire" value={content} onChangeText={setContent} />

      <TouchableOpacity style={styles.button} onPress={addComment}>
        <Text style={styles.buttonText}>Ajouter</Text>
      </TouchableOpacity>
    </View>
  );
}
