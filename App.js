import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import RootNavigator from './src/navigation/RootNavigator';
import { CombinedProviders } from './src/context/CombinedProviders';

export default function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <CombinedProviders>
        <RootNavigator />
        <StatusBar style="auto" />
      </CombinedProviders>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
