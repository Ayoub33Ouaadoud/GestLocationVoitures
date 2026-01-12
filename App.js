import { useEffect } from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { openDB } from './src/database/database';
import { AuthProvider } from './src/context/AuthContext';

export default function App() {
  useEffect(() => {
    openDB();
  }, []);

  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
