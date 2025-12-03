

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Alert, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import { CadastroScreenProps } from '../types/NavigationTypes'; 


export default function Cadastro({ navigation }: CadastroScreenProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [foto, setFoto] = useState<string>(''); 


  const tirarFoto = async () => {
  
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permissão Negada', 'Precisamos da sua permissão para acessar a câmera.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1, 
      allowsEditing: true, 
      aspect: [1, 1], 
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
     
      setFoto(result.assets[0].uri); 
    }
  };

  
  const verPerfil = () => {
    if (!nome || !email || !foto) {
      Alert.alert('Atenção', 'Por favor, preencha Nome, E-mail e tire uma Foto antes de continuar.');
      return;
    }

    
    navigation.navigate('Perfil', { nome, email, foto });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Perfil</Text>

      
      <TextInput
        style={styles.input}
        placeholder="Seu Nome"
        value={nome}
        onChangeText={setNome}
      />

      
      <TextInput
        style={styles.input}
        placeholder="Seu E-mail"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

     
      <TouchableOpacity style={styles.btnCamera} onPress={tirarFoto}>
        <Text style={styles.txtBtn}>Tirar Foto</Text>
      </TouchableOpacity>
      
     
      {foto ? (
        <Image 
          source={{ uri: foto }} 
          style={styles.previaImagem} 
        />
      ) : (
        <View style={styles.placeholderFoto}>
          <Text style={styles.txtPlaceholder}>Nenhuma foto</Text>
        </View>
      )}

     
      <TouchableOpacity 
        style={styles.btnPerfil} 
        onPress={verPerfil}
      >
        <Text style={styles.txtBtn}>Ver Perfil</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#724400ff', 
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#fff1c3ff',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#fff1c3ff',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff1c3ff',
    fontSize: 16,
  },
  btnCamera: {
    backgroundColor: '#fff1c3ff', 
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 30,
    marginBottom: 20,
  },
  btnPerfil: {
    backgroundColor: '#fff1c3ff', 
    borderRadius: 8,
    paddingVertical: 15,
    paddingHorizontal: 30,
    marginTop: '5%', 
    width: '100%',
    alignItems: 'center',
  },
  txtBtn: {
    fontSize: 18,
    color: '#724400ff',
    fontWeight: 'bold',
  },
  previaImagem: {
    width: 150,
    height: 150,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#333',
    marginBottom: 20,
  },
  placeholderFoto: {
    width: 150,
    height: 150,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  txtPlaceholder: {
    color: '#888',
  }
});