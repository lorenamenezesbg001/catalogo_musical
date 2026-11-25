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
            navigation.navigate('MeusAlbuns', { usuario: usuario });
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
        padding: 20,
        backgroundColor: '#f5f5f5'
    },

    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 15
    },

    texto: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 30
    },

    input: {
        width: '100%',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        fontSize: 16
    },

    botao: {
        backgroundColor: '#673ab7',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 10,
        marginTop: 10,
        marginBottom: 20
    },

    textoBotao: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    },

    link: {
        color: '#673ab7',
        fontSize: 14
    }

});
