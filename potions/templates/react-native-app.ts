import type { Potion } from '../types';

export const reactNativeApp: Potion = {
  id: 'react-native-app',
  name: 'React Native Mobile App',
  description: 'Cross-platform mobile app with Expo, navigation, and native features',
  stack: ['React Native', 'Expo', 'TypeScript', 'React Navigation', 'Async Storage'],
  features: ['Cross-platform', 'Navigation', 'Push notifications', 'Camera access', 'Offline storage'],
  repo: 'https://github.com/expo/expo',
  category: 'mobile',
  difficulty: 'intermediate',
  tags: ['mobile', 'react-native', 'expo', 'ios', 'android'],
  author: 'Expo',
  lastUpdated: '2024-01-18',
  stars: 25000,
  license: 'MIT',
  demo: 'https://expo.dev',
  documentation: 'https://docs.expo.dev',
  requirements: {
    node: '>=18.0.0',
    npm: '>=8.0.0',
    os: ['Windows', 'macOS', 'Linux']
  },
  installSteps: [
    'npm install -g @expo/cli',
    'npx create-expo-app MyApp --template',
    'cd MyApp',
    'npx expo install @react-navigation/native @react-navigation/stack',
    'npx expo install react-native-screens react-native-safe-area-context',
    'npx expo install @react-native-async-storage/async-storage',
    'npx expo install expo-camera expo-notifications',
    'Configure app.json for native features',
    'Run: npx expo start'
  ],
  envVars: [
    {
      name: 'EXPO_PUBLIC_API_URL',
      description: 'Your backend API URL',
      required: false,
      example: 'https://api.yourapp.com'
    },
    {
      name: 'EXPO_PUBLIC_SUPABASE_URL',
      description: 'Supabase URL for backend services',
      required: false,
      example: 'https://your-project.supabase.co'
    }
  ]
};
