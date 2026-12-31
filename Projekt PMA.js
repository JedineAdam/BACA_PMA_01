import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HladanieObci from './screens/HladanieObci';

export default function App() {
  return (
    <SafeAreaProvider>
      <HladanieObci />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
