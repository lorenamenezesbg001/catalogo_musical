import { useState, useEffect } from 'react';

import { albumService } from '../database/database';

import { StyleSheet, Text, View, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';

export default function MeusAlbuns({ navigation, route, db }) {

    const usuario = route.params?.usuario;

    if (!usuario) {
    return (
        <View style={styles.container}>
            <Text style={styles.texto}>
                Faça login para acessar seus álbuns.
            </Text>
            <TouchableOpacity
                style={styles.botao}
                onPress={() => navigation.navigate('Login')}
            >
                <Text style={styles.textoBotao}>Ir para o login</Text>
            </TouchableOpacity>
        </View>
    );
}

    const [albuns, setAlbuns] = useState([]);

    const [nome, setNome] = useState('');

    const [ano, setAno] = useState('');

    const [genero, setGenero] = useState('');

    const [idEdicao, setIdEdicao] = useState(null);

    async function cadastrarAlbum() {

        if (!nome || !ano || !genero) {
            alert('Preencha todos os campos!');
            return;
        }

        if (!Number.isInteger(Number(ano))) {
            alert('Informe um ano válido!');
            return;
        }

        try {

            if (idEdicao === null) {

                await albumService.create(
                    db,
                    nome,
                    parseInt(ano),
                    genero,
                    null,
                    usuario.id
                );

                alert('Álbum cadastrado com sucesso!');

            } else {

                await albumService.update(
                    db,
                    idEdicao,
                    nome,
                    parseInt(ano),
                    genero,
                    null,
                    usuario.id
                );

                alert('Álbum atualizado com sucesso!');
            }

            setNome('');
            setAno('');
            setGenero('');
            setIdEdicao(null);

            const resultado = await albumService.getAll(db, usuario.id);
            setAlbuns(resultado);

        } catch (error) {

            console.log('Erro ao cadastrar ou atualizar álbum:', error);
            alert('Erro ao salvar álbum!');

        }
    }

    async function excluirAlbum(id) {

    Alert.alert(
        'Confirmar exclusão',
        'Tem certeza de que deseja excluir este álbum?',

        [
            {
                text: 'Cancelar',
                style: 'cancel'
            },

            {
                text: 'Excluir',
                style: 'destructive',

                onPress: async () => {

                    try {

                        await albumService.delete(db, id, usuario.id);

                        alert('Álbum excluído com sucesso!');

                        const resultado = await albumService.getAll(db, usuario.id);
                        setAlbuns(resultado);

                    } catch (error) {

                        console.log('Erro ao excluir álbum:', error);
                        alert('Erro ao excluir álbum!');

                    }
                }
            }
        ]
    );
}

    function editarAlbum(item) {

        setIdEdicao(item.id);
        setNome(item.nome);
        setAno(item.ano ? item.ano.toString() : '');
        setGenero(item.genero || '');

    }
    function cancelarEdicao() {

    setIdEdicao(null);
    setNome('');
    setAno('');
    setGenero('');

}

    useEffect(() => {

        async function carregarAlbuns() {

            try {

                const resultado = await albumService.getAll(db, usuario.id);
                setAlbuns(resultado);

            } catch (error) {

                console.log('Erro ao carregar álbuns:', error);

            }
        }

        if (usuario) {
            carregarAlbuns();
        }

    }, [db, usuario]);

    const criaItem = ({ item }) => (

        <View style={styles.listaItem}>

            <Text style={styles.textoForte}>
                Nome: <Text style={styles.textoNormal}>{item.nome}</Text>
            </Text>

            <Text style={styles.textoForte}>
                Ano: <Text style={styles.textoNormal}>{item.ano}</Text>
            </Text>

            <Text style={styles.textoForte}>
                Gênero: <Text style={styles.textoNormal}>{item.genero}</Text>
            </Text>

            <TouchableOpacity
                style={styles.botaoEditar}
                onPress={() => editarAlbum(item)}
            >
                <Text style={styles.textoBotao}>Editar álbum</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botaoExcluir}
                onPress={() => excluirAlbum(item.id)}
            >
                <Text style={styles.textoBotao}>Excluir álbum</Text>
            </TouchableOpacity>

        </View>
    );

    return (

        <View style={styles.container}>

            <Text style={styles.titulo}>
                Meus Álbuns
            </Text>
            <TouchableOpacity
    style={styles.botaoSair}
    onPress={() => navigation.navigate('Home')}
>
    <Text style={styles.textoBotao}>Sair da conta</Text>
</TouchableOpacity>


            <Text style={styles.texto}>
                Aqui você poderá organizar sua coleção musical!
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Nome do álbum"
                value={nome}
                onChangeText={setNome}
            />

            <TextInput
                style={styles.input}
                placeholder="Ano de lançamento"
                value={ano}
                onChangeText={setAno}
                keyboardType="numeric"
            />

            <TextInput
                style={styles.input}
                placeholder="Gênero musical"
                value={genero}
                onChangeText={setGenero}
            />

            <TouchableOpacity
                style={styles.botao}
                onPress={cadastrarAlbum}
            >
                <Text style={styles.textoBotao}>
                    {idEdicao === null ? 'Cadastrar álbum' : 'Salvar alterações'}
                </Text>
            </TouchableOpacity>
            {idEdicao !== null && (
    <TouchableOpacity
        style={styles.botaoCancelar}
        onPress={cancelarEdicao}
    >
        <Text style={styles.textoBotao}>
            Cancelar edição
        </Text>
    </TouchableOpacity>
)}

            <FlatList
                data={albuns}
                renderItem={criaItem}
                keyExtractor={item => item.id.toString()}
                ListEmptyComponent={
                    <Text style={styles.texto}>
                        Você ainda não cadastrou nenhum álbum.
                    </Text>
                }
            />

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5'
    },

    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center'
    },

    texto: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 30
    },

    listaItem: {
        backgroundColor: '#d8e4ed',
        marginBottom: 15,
        padding: 20,
        borderRadius: 15,
        elevation: 3
    },

    textoForte: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#222',
        marginBottom: 5
    },

    textoNormal: {
        fontWeight: 'normal',
        color: '#444'
    },

    input: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 10,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#ccc',
        fontSize: 16
    },

    botao: {
        backgroundColor: '#673ab7',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 25
    },

    textoBotao: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    },

    botaoEditar: {
        backgroundColor: '#6aaff0',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10
    },

    botaoExcluir: {
        backgroundColor: '#d9534f',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10
    },
    botaoCancelar: {
    backgroundColor: '#777',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15
},
    botaoSair: {
    backgroundColor: '#777',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20
}


});
