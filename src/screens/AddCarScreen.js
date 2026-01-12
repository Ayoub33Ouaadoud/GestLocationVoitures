import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/globalStyles';
import { openDB } from '../database/database';

export default function AddCarScreen({ navigation }) {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [price, setPrice] = useState('');

  const addCar = async () => {
    const db = await openDB();
    await db.runAsync(
      'INSERT INTO cars (brand, model, year, price) VALUES (?, ?, ?, ?)',
      [brand, model, year, price]
    );
    navigation.goBack();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Ajouter une voiture</Text>

      <TextInput style={styles.input} placeholder="Marque" value={brand} onChangeText={setBrand} />
      <TextInput style={styles.input} placeholder="Modèle" value={model} onChangeText={setModel} />
      <TextInput style={styles.input} placeholder="Année" keyboardType="numeric" value={year} onChangeText={setYear} />
      <TextInput style={styles.input} placeholder="Prix" keyboardType="numeric" value={price} onChangeText={setPrice} />

      <TouchableOpacity style={styles.button} onPress={addCar}>
        <Text style={styles.buttonText}>Ajouter</Text>
      </TouchableOpacity>
    </View>
  );
}
