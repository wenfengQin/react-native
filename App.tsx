import { SafeAreaProvider } from 'react-native-safe-area-context';
import IndexPage from './src/pages/index';

function App() {
  return (
    <SafeAreaProvider>
      <IndexPage />
    </SafeAreaProvider>
  );
}

export default App;
