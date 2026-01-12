import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/globalStyles';
import { openDB } from '../database/database';

export default function AddAgencyScreen({ navigation }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  const addAgency = async () => {
    const db = await openDB();
    await db.runAsync(
      'INSERT INTO agencies (name, address, phone) VALUES (?, ?, ?)',
      [name, address, phone]
    );
    navigation.goBack();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Ajouter Agence</Text>

      <TextInput style={styles.input} placeholder="Nom" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Adresse" value={address} onChangeText={setAddress} />
      <TextInput style={styles.input} placeholder="Téléphone" value={phone} onChangeText={setPhone} />

      <TouchableOpacity style={styles.button} onPress={addAgency}>
        <Text style={styles.buttonText}>Ajouter</Text>
      </TouchableOpacity>
    </View>
  );
}
