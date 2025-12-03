import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { PerfilScreenProps } from '../types/NavigationTypes'; 
export default function Perfil({ navigation, route }: PerfilScreenProps) {
const { nome, email, foto } = route.params; 

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Perfil</Text>
      
    
      {foto ? (
        <Image 
          source={{ uri: foto }} 
          style={styles.previaImagem} 
        />
      ) : (
        <Text>Nenhuma foto capturada.</Text>
      )}

     
      <View style={styles.dataContainer}>
        <Text style={styles.label}>Nome:</Text>
        <Text style={styles.data}>{nome}</Text>
        <Text style={styles.label}>E-mail:</Text>
        <Text style={styles.data}>{email}</Text>
      </View>

      
      <TouchableOpacity 
        style={styles.btnVoltar} 
        onPress={() => navigation.goBack()} 
      >
        <Text style={styles.txtBtn}>Voltar para o Cadastro</Text>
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
  previaImagem: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: '#fff1c3ff',
    marginBottom: 30,
  },
  dataContainer: {
    width: '100%',
    padding: 15,
    backgroundColor: '#fff1c3ff',
    borderRadius: 10,
    marginBottom: 40,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#724400ff',
    marginTop: 10,
  },
  data: {
    fontSize: 18,
    color: '#724400ff',
    marginBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#724400ff',
    paddingBottom: 5,
  },
  btnVoltar: {
    backgroundColor: '#fff1c3ff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 30,
  },
  txtBtn: {
    fontSize: 18,
    color: '#724400ff',
    fontWeight: 'bold',
  },
});