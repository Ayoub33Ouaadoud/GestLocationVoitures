import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/globalStyles';

export default function DashboardScreen({ navigation, setIsAuthenticated }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>📊 Gestion Location Voitures</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('CarList')}
      >
        <Text style={styles.buttonText}>🚗 Gestion des voitures</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Agencies')}
      >
        <Text style={styles.buttonText}>🏢 Gestion des agences</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Comments')}
      >
        <Text style={styles.buttonText}>💬 Gestion des commentaires</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#e74c3c' }]}
        onPress={() => setIsAuthenticated(false)}
      >
        <Text style={styles.buttonText}>🚪 Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
}
