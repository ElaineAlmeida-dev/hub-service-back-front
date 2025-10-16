import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { Image } from 'react-native';
// import logo from '../assets/logo.png';


export default function Home() {
  const navigation = useNavigation();

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Conteúdo Central */}
        <View style={styles.content}>
          {/* <Image source={logo} style={styles.logoImage} /> */}
          <Text style={styles.logo}>HUB SERVICE</Text>
          <Text style={styles.welcome}>Bem-vindo</Text>
          <Text style={styles.subtitle}>Encontre quem pode te ajudar.</Text>
        </View>

        {/* Rodapé com ícones */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Home')}>
            <FontAwesome name="home" size={24} color="#000" />
            <Text style={styles.menuText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.menuItem}>
            <MaterialIcons name="login" size={24} color="#000" />
            <Text style={styles.menuText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => {}} style={styles.menuItem}>
            <MaterialIcons name="build" size={24} color="#000" />
            <Text style={styles.menuText}>Serviço</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Perfil')} style={styles.menuItem}>
            <MaterialIcons name="person" size={24} color="#000" />
            <Text style={styles.menuText}>Perfil</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => {}} style={styles.menuItem}>
            <MaterialIcons name="call" size={24} color="#000" />
            <Text style={styles.menuText}>Contato</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('CadastroCliente')} style={styles.menuItem}>
            <MaterialIcons name="person-add" size={24} color="#000" />
            <Text style={styles.menuText}>Cadastro Cliente</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('CadastroPrestador')} style={styles.menuItem}>
            <MaterialIcons name="person-add" size={24} color="#000" />
            <Text style={styles.menuText}>Cadastro Prestador</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#FFD84D',
  },
  container: {
    paddingVertical: 30,
    paddingHorizontal: '5%',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 500,
    marginBottom: 40,
  },
  logo: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 20,
    fontFamily: 'Courier New',
    textAlign: 'center',
  },
  logoImage: {
  width: 120,
  height: 120,
  resizeMode: 'contain',
  marginBottom: 20,
},
  welcome: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    fontFamily: 'Courier New',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#333',
    marginBottom: 30,
    fontFamily: 'Courier New',
    textAlign: 'center',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#000',
    paddingTop: 30,
    width: '100%',
    maxWidth: 500,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: 15,
  },
  menuItem: {
    alignItems: 'center',
    marginVertical: 10,
  },
  menuText: {
    fontSize: 12,
    color: '#000',
    marginTop: 4,
    fontFamily: 'Courier New',
  },
});








