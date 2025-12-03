import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types/NavigationTypes'; 
import Cadastro from './telas/cadastro'; 
import Perfil from './telas/perfil';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Cadastro" 
      >
        <Stack.Screen 
          name="Cadastro" 
          component={Cadastro} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Perfil" 
          component={Perfil} 
          options={{ title: 'Detalhes do Perfil' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}