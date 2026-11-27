import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { usuarioService } from '../database/database';

export default function Cadastro({ navigation, db }) {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    async function cadastrar() {
    if (!nome || !email || !senha) {
        alert('Preencha todos os campos!');
        return;
    }
    try {
        await usuarioService.create(db, nome, email, senha);

        alert('Cadastro realizado com sucesso!');

        setNome('');
        setEmail('');
        setSenha('');

    } catch (error) {
        alert('Não foi possível realizar o cadastro. Verifique se o e-mail já está cadastrado.');
    }
}
    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                Criar conta
            </Text>

            <Text style={styles.texto}>
                Cadastre-se para organizar seus álbuns favoritos!
            </Text>

            <TextInput
            style={styles.input}
            placeholder="Nome"
            value={nome}
            onChangeText={setNome}
            />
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
                onPress={cadastrar}
            >
                <Text style={styles.textoBotao}>
                    Cadastrar
                </Text>
            </TouchableOpacity>
<TouchableOpacity
    onPress={() => navigation.navigate('Login')}
>
    <Text style={styles.link}>
        Já tem uma conta? Entrar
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
        marginTop: 10
    },

    textoBotao: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    },

    link: {
    color: '#673ab7',
    fontSize: 14,
    marginTop: 15
}


});
