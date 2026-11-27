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
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 30,
    fontWeight: '900',
    color: '#673ab7',
    marginBottom: 10,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  texto: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 18,
  },
  listaItem: {
    backgroundColor: '#d8e4ed',
    marginBottom: 16,
    padding: 20,
    borderTopLeftRadius: 22,
    borderBottomRightRadius: 22,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 8,
    borderLeftWidth: 6,
    borderLeftColor: '#673ab7',
    elevation: 3,
  },
  textoForte: {
    fontWeight: '800',
    fontSize: 15,
    color: '#673ab7',
    marginBottom: 4,
  },
  textoNormal: {
    fontWeight: '600',
    color: '#222222',
  },
  input: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#d8e4ed',
    fontSize: 15,
    color: '#222222',
  },
  botao: {
    backgroundColor: '#673ab7',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 16,
    shadowColor: '#673ab7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  botaoEditar: {
    backgroundColor: '#6aaff0',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 12,
  },
  botaoExcluir: {
    backgroundColor: '#d9534f',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 8,
  },
  botaoCancelar: {
    backgroundColor: '#777777',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 18,
  },
  botaoSair: {
    backgroundColor: '#555555',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 16,
  },
});
