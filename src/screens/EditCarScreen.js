import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/globalStyles';
import { openDB } from '../database/database';

export default function EditCarScreen({ route, navigation }) {
  const { car } = route.params;

  const [brand, setBrand] = useState(car.brand);
  const [model, setModel] = useState(car.model);
  const [year, setYear] = useState(car.year.toString());
  const [price, setPrice] = useState(car.price.toString());

  const updateCar = async () => {
    const db = await openDB();
    await db.runAsync(
      'UPDATE cars SET brand=?, model=?, year=?, price=? WHERE id=?',
      [brand, model, year, price, car.id]
    );
    navigation.goBack();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Modifier voiture</Text>

      <TextInput style={styles.input} value={brand} onChangeText={setBrand} />
      <TextInput style={styles.input} value={model} onChangeText={setModel} />
      <TextInput style={styles.input} value={year} keyboardType="numeric" onChangeText={setYear} />
      <TextInput style={styles.input} value={price} keyboardType="numeric" onChangeText={setPrice} />

      <TouchableOpacity style={styles.button} onPress={updateCar}>
        <Text style={styles.buttonText}>Modifier</Text>
      </TouchableOpacity>
    </View>
  );
}
