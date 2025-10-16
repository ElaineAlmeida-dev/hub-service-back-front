import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EscolhaCadastro from './screens/EscolhaCadastro';
import CadastroCliente from './screens/CadastroCliente';
import CadastroPrestador from './screens/CadastroPrestador';
import Home from './screens/Home';
import Login from './screens/Login'



const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
   
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="EscolhaCadastro" component={EscolhaCadastro} />
        <Stack.Screen name="CadastroCliente" component={CadastroCliente} />
        <Stack.Screen name="CadastroPrestador" component={CadastroPrestador} />
       <Stack.Screen name="Login" component={Login} />
       <Stack.Screen name="Home" component={Home} />
       {/*<Stack.Screen name="Perfil" component={Perfil} />*/ }

      </Stack.Navigator>
    </NavigationContainer>
  );
}

