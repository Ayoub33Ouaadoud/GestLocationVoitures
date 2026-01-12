import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/globalStyles';
import { openDB } from '../database/database';

export default function EditAgencyScreen({ route, navigation }) {
  const { agency } = route.params;

  const [name, setName] = useState(agency.name);
  const [address, setAddress] = useState(agency.address);
  const [phone, setPhone] = useState(agency.phone);

  const updateAgency = async () => {
    const db = await openDB();
    await db.runAsync(
      'UPDATE agencies SET name=?, address=?, phone=? WHERE id=?',
      [name, address, phone, agency.id]
    );
    navigation.goBack();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Modifier Agence</Text>

      <TextInput style={styles.input} value={name} onChangeText={setName} />
      <TextInput style={styles.input} value={address} onChangeText={setAddress} />
      <TextInput style={styles.input} value={phone} onChangeText={setPhone} />

      <TouchableOpacity style={styles.button} onPress={updateAgency}>
        <Text style={styles.buttonText}>Modifier</Text>
      </TouchableOpacity>
    </View>
  );
}
