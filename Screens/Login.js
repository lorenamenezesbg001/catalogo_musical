import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { usuarioService } from '../database/database';

export default function Login({ navigation, db }) {

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function entrar() {
    if (!email || !senha) {
        alert('Preencha todos os campos!');
        return;
    }

    try {
        const usuario = await usuarioService.login(db, email, senha);

        if (usuario) {
            alert('Login realizado com sucesso!');
            navigation.replace('Principal', {
                    screen: 'Home',
                    params: { usuario: usuario },
                });
        } else {
            alert('E-mail ou senha incorretos!');
        }

    } catch (error) {
        alert('Erro ao realizar login!');
    }
}

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                Entrar
            </Text>

            <Text style={styles.texto}>
                Entre na sua conta para acessar seus álbuns!
            </Text>

            <TextInput
                style={styles.input}
                placeholder="E-mail"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                style={styles.input}
                placeholder="Senha"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
            />

            <TouchableOpacity
                style={styles.botao}
                onPress={entrar}
            >
                <Text style={styles.textoBotao}>
                    Entrar
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => navigation.navigate('Cadastro')}
            >
                <Text style={styles.link}>
                    Ainda não tem conta? Cadastre-se
                </Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 34,
    fontWeight: '900',
    color: '#673ab7',
    marginBottom: 8,
    letterSpacing: -0.8,
  },
  texto: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  input: {
    width: '100%',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 18,
    marginBottom: 14,
    fontSize: 16,
    color: '#222222',
    borderWidth: 2,
    borderColor: '#d8e4ed',
  },
  botao: {
    backgroundColor: '#673ab7',
    width: '100%',
    paddingVertical: 17,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 22,
    shadowColor: '#673ab7',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 5,
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  link: {
    color: '#673ab7',
    fontSize: 15,
    fontWeight: '700',
    textDecorationLine: 'underline',
    marginTop: 6,
  },
});
