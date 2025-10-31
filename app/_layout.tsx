import { Stack } from 'expo-router';
import { PaperProvider, DefaultTheme } from 'react-native-paper';

const ZaloTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#00B0FF',
    background: '#FFFFFF',
  },
};

export default function RootLayout() {
  return (
    <PaperProvider theme={ZaloTheme}>
      <Stack screenOptions={{ headerShown: false }} />
    </PaperProvider>
  );
}