import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Auth
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

// Dashboard
import DashboardScreen from '../screens/DashboardScreen';

// Voitures
import CarListScreen from '../screens/CarListScreen';
import AddCarScreen from '../screens/AddCarScreen';
import EditCarScreen from '../screens/EditCarScreen';

// Agences
import AgencyListScreen from '../screens/AgencyListScreen';
import AddAgencyScreen from '../screens/AddAgencyScreen';
import EditAgencyScreen from '../screens/EditAgencyScreen';

// Commentaires
import CommentListScreen from '../screens/CommentListScreen';
import AddCommentScreen from '../screens/AddCommentScreen';
import EditCommentScreen from '../screens/EditCommentScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>

        {/* 🔐 AUTH STACK */}
        {!isAuthenticated ? (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: 'Bienvenue' }}
            />

            <Stack.Screen name="Login">
              {(props) => (
                <LoginScreen
                  {...props}
                  setIsAuthenticated={setIsAuthenticated}
                />
              )}
            </Stack.Screen>

            <Stack.Screen
              name="Register"
              component={RegisterScreen}
              options={{ title: 'Créer un compte' }}
            />
          </>
        ) : (
          <>
            {/* ✅ GESTION STACK (APRÈS LOGIN) */}
            <Stack.Screen
              name="Dashboard"
              options={{ title: 'Tableau de bord', headerLeft: () => null }}
            >
              {(props) => (
                <DashboardScreen
                  {...props}
                  setIsAuthenticated={setIsAuthenticated}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="CarList" component={CarListScreen} />
            <Stack.Screen name="AddCar" component={AddCarScreen} />
            <Stack.Screen name="EditCar" component={EditCarScreen} />

            <Stack.Screen name="Agencies" component={AgencyListScreen} />
            <Stack.Screen name="AddAgency" component={AddAgencyScreen} />
            <Stack.Screen name="EditAgency" component={EditAgencyScreen} />

            <Stack.Screen name="Comments" component={CommentListScreen} />
            <Stack.Screen name="AddComment" component={AddCommentScreen} />
            <Stack.Screen name="EditComment" component={EditCommentScreen} />
          </>
        )}

      </Stack.Navigator>
    </NavigationContainer>
  );
}
