import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function EscolhaCadastro() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Escolha o tipo de cadastro</Text>

        <View style={styles.option}>
          <Text style={styles.optionTitle}>Cliente</Text>
          <Text style={styles.optionText}>Cadastre-se para contratar serviços</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('CadastroCliente')}
          >
            <Text style={styles.buttonText}>Cadastrar como Cliente</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.separator} />

        <View style={styles.option}>
          <Text style={styles.optionTitle}>Prestador de Serviços</Text>
          <Text style={styles.optionText}>Cadastre-se para oferecer serviços</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('CadastroPrestador')}
          >
            <Text style={styles.buttonText}>Cadastrar como Prestador</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFD700',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingVertical: 30,
  },
  title: {
    fontFamily: 'Courier New',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 400,
    elevation: 4,
  },
  option: {
    marginBottom: 20,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
    fontFamily: 'Courier New',
  },
  optionText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
    fontFamily: 'Courier New',
  },
  button: {
    backgroundColor: '#FFD700',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 15,
  },
  separator: {
    height: 1,
    backgroundColor: '#FFD700',
    marginVertical: 10,
  },
});








