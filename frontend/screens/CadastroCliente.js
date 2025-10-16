import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';

export default function CadastroCliente() {
  const navigation = useNavigation();
  const [form, setForm] = useState({
    nome: '',
    email: '',
    confirmarEmail: '',
    telefone: '',
    cpf: '',
    nascimento: '',
    cep: '',
    endereco: '',
    complemento: '',
    cidade: '',
    estado: '',
    senha: '',
    confirmarSenha: '',
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      // Validar se as senhas coincidem
      if (form.senha !== form.confirmarSenha) {
        alert('As senhas não coincidem!');
        return;
      }

      // Validar se os emails coincidem
      if (form.email !== form.confirmarEmail) {
        alert('Os emails não coincidem!');
        return;
      }

      // Preparar dados no formato correto para o backend
      const userData = {
        name: form.nome,
        email: form.email,
        password: form.senha,
        password_confirmation: form.confirmarSenha,
        first_name: form.nome.split(' ')[0] || form.nome,
        last_name: form.nome.split(' ').slice(1).join(' ') || '',
        phone: form.telefone,
        cpf: form.cpf,
        birth_date: form.nascimento,
        address: {
          cep: form.cep,
          endereco: form.endereco,
          complemento: form.complemento,
          cidade: form.cidade,
          estado: form.estado
        }
      };

      console.log('Enviando dados:', userData);

      const response = await axios.post('http://localhost:3000/api/v1/auth/register', {
        auth: userData
      });

      console.log('Resposta do servidor:', response.data);
      alert('Cadastro realizado com sucesso!');
      navigation.navigate('Login');
    } catch (error) {
      console.error('Erro ao cadastrar:', error);
      if (error.response) {
        console.error('Dados do erro:', error.response.data);
        const errorData = error.response.data;
        
        // Tratamento específico para diferentes tipos de erro
        if (errorData.details && errorData.details.length > 0) {
          // Erro de validação com detalhes
          const errorMessage = errorData.details.join(', ');
          alert(`Erro de validação: ${errorMessage}`);
        } else if (errorData.error) {
          // Erro geral
          alert(`Erro: ${errorData.error}`);
        } else if (errorData.message) {
          // Mensagem de erro
          alert(`Erro: ${errorData.message}`);
        } else {
          alert('Erro desconhecido ao cadastrar usuário.');
        }
      } else {
        alert('Erro de conexão. Verifique se o backend está rodando na porta 3000.');
      }
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Cadastro de Cliente</Text>

        {[
          { label: 'Nome', key: 'nome' },
          { label: 'Email', key: 'email' },
          { label: 'Confirmar Email', key: 'confirmarEmail' },
          { label: 'Telefone', key: 'telefone' },
          { label: 'CPF', key: 'cpf' },
          { label: 'Data de Nascimento', key: 'nascimento' },
          { label: 'CEP', key: 'cep' },
          { label: 'Endereço', key: 'endereco' },
          { label: 'Número/Complemento', key: 'complemento' },
          { label: 'Cidade', key: 'cidade' },
          { label: 'Estado', key: 'estado' },
          { label: 'Senha', key: 'senha' },
          { label: 'Confirmar Senha', key: 'confirmarSenha' },
        ].map((field) => (
          <View key={field.key} style={styles.inputGroup}>
            <Text style={styles.label}>{field.label}</Text>
            <TextInput
              style={styles.input}
              value={form[field.key]}
              onChangeText={(text) => handleChange(field.key, text)}
              secureTextEntry={field.key.includes('senha')}
            />
          </View>
        ))}

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Cadastrar</Text>
        </TouchableOpacity>
       <TouchableOpacity style={styles.clearButton} onPress={() => setForm({})}>
            <Text style={styles.clearText}>Limpar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFD84D',
    paddingVertical: 30,
    paddingHorizontal: '5%',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 500,
    elevation: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    fontFamily: 'Courier New',
    textAlign: 'center',
  },
  inputGroup: {
    width: '100%',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
    color: '#333',
    fontFamily: 'Courier New',
  },
  input: {
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
  },
  button: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFEB3B',
    fontWeight: 'bold',
    fontSize: 16,
  },
   clearButton: {
    borderColor: '#333',
    borderWidth: 1,
    padding: 15,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  clearText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 16,
  },
});





