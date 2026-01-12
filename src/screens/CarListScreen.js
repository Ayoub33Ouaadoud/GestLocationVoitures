import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import styles from '../styles/globalStyles';
import { openDB } from '../database/database';

export default function CarListScreen({ navigation }) {
  const [cars, setCars] = useState([]);

  const loadCars = async () => {
    const db = await openDB();
    const result = await db.getAllAsync('SELECT * FROM cars');
    setCars(result);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadCars);
    return unsubscribe;
  }, [navigation]);

  const deleteCar = async (id) => {
    const db = await openDB();
    await db.runAsync('DELETE FROM cars WHERE id = ?', [id]);
    loadCars();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>🚘 Voitures disponibles</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AddCar')}>
        <Text style={styles.buttonText}>Ajouter une voiture</Text>
      </TouchableOpacity>

      <FlatList
        data={cars}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.brand} {item.model}</Text>
            <Text>💰 {item.price} DH</Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => navigation.navigate('EditCar', { car: item })}
              >
                <Text style={styles.buttonText}>Modifier</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dangerButton}
                onPress={() => deleteCar(item.id)}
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
