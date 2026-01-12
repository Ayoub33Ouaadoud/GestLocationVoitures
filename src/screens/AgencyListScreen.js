import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import styles from '../styles/globalStyles';
import { openDB } from '../database/database';

export default function AgencyListScreen({ navigation }) {
  const [agencies, setAgencies] = useState([]);

  const loadAgencies = async () => {
    const db = await openDB();
    const result = await db.getAllAsync('SELECT * FROM agencies');
    setAgencies(result);
  };

  useEffect(() => {
    const unsub = navigation.addListener('focus', loadAgencies);
    return unsub;
  }, [navigation]);

  const deleteAgency = async (id) => {
    const db = await openDB();
    await db.runAsync('DELETE FROM agencies WHERE id=?', [id]);
    loadAgencies();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>🏢 Agences</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('AddAgency')}
      >
        <Text style={styles.buttonText}>Ajouter une agence</Text>
      </TouchableOpacity>

      <FlatList
        data={agencies}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>📍 {item.name}</Text>
            <Text>{item.address}</Text>
            <Text>📞 {item.phone}</Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => navigation.navigate('EditAgency', { agency: item })}
              >
                <Text style={styles.buttonText}>Modifier</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dangerButton}
                onPress={() => deleteAgency(item.id)}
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
