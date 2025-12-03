export type RootStackParamList = {

  Cadastro: undefined; 

  Perfil: {
    nome: string;
    email: string;
    foto: string; 
  };
};


import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type CadastroScreenProps = NativeStackScreenProps<RootStackParamList, 'Cadastro'>;


export type PerfilScreenProps = NativeStackScreenProps<RootStackParamList, 'Perfil'>;