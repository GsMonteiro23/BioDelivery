import { StatusBar } from 'expo-status-bar';
import { AppRouter } from './routes/routes';

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <AppRouter />
    </>
  );
}
