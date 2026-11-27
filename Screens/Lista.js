import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image, Linking, Alert } from 'react-native';

const albuns = [
    {
      id: 1,
      nome: "GUTS",
      ano: 2023,
      genero: 'Pop-Rock',
      imagem: require('../assets/guts.png'),
      review: "19 anos e muita raiva feminina!",
      url: 'https://open.spotify.com/intl-pt/album/1D06fz3cuob62ysTS8k6gu?si=4CmbMLRRQG-na5dfiVSWZghttps://open.spotify.com/intl-pt/album/1D06fz3cuob62ysTS8k6gu?si=4CmbMLRRQG-na5dfiVSWZg',
    },
    {
      id: 3,
      nome: "Norman Fucking Rockwell!",
      ano: 2019,
      genero: 'Indie',
      imagem: require('../assets/norman.jpg'),
      review: "Tristeza nível Sylvia Plath",
      url: 'https://open.spotify.com/intl-pt/album/5XpEKORZ4y6OrCZSKsi46A?si=E5YyH4--SC29oFp-rJ5X8Q',
    },
    {
      id: 5,
      nome: "From the Pyre",
      ano: 2025,
      genero: 'Rock',
      imagem: require('../assets/fromthe.jpg'),
      review: "Rock inglês feminino contemporâneo",
      url: 'https://open.spotify.com/intl-pt/album/3xxkjx6Hgl8sWpNfuqhHtD?si=q0B7X8XXRg6lTSR-01zb3g',
    },
    {
      id: 9,
      nome: "The Rise and Fall of a Midwest Princess",
      ano: 2024,
      genero: 'Pop',
      imagem: require('../assets/therise.jpg'),
      review: "Suco do pop e lesbianismo <3",
      url: 'https://open.spotify.com/intl-pt/album/0EiI8ylL0FmWWpgHVTsZjZ?si=nB0KnbAgRCCZayz6atNUhw',
    },
    {
      id: 11,
      nome: "you seem pretty sad for a girl so in love",
      ano: 2026,
      genero: 'Pop',
      imagem: require('../assets/you.png'),
      review: "A dualidade de estar apaixonada",
      url: 'https://open.spotify.com/intl-pt/album/2NSzwyYvQvdOQAoEjrlw9c',
    },
    {
      id: 2,
      nome: "Bewitched: The Goddess Edition",
      ano: 2024,
      genero: 'Jazz',
      imagem: require('../assets/bewi.jpg'),
      review: "Álbum que encanta.",
      url: 'https://open.spotify.com/intl-pt/album/1hmlhl74JfLyUqmqtCwvFb?si=SwR4e1eJRLqWjRIE6oD0UA',
    },
    {
      id: 4,
      nome: "Ego Death at a Bachelorette Party",
      ano: 2025,
      genero: 'Pop',
      imagem: require('../assets/ego.jpg'),
      review: "Álbum lindo!",
      url: 'https://open.spotify.com/intl-pt/album/3MROTtttK946gHaTkXeP8b?si=sbJ67OELTUCmES4qIm_FnQ',
    },
    {
      id: 6,
      nome: "emails i cant send fwd",
      ano: 2022,
      genero: 'Pop',
      imagem: require('../assets/email.jpg'),
      review: "Álbum emocionante!",
      url: 'https://open.spotify.com/intl-pt/album/2g4aJTa5ejGpp0O0GKzWAQ?si=5E2FClFgSLy8cnUghjDUiw',
    },
    {
      id: 7,
      nome: "Suki Waterhouse",
      ano: 2026,
      genero: 'Pop',
      imagem: require('../assets/love.jpg'),
      review: "Álbum que dá vontade de viver!",
      url: 'https://open.spotify.com/intl-pt/album/6rLBGig7awR8nRMt0suKbv?si=hGaGfywQQM-qRX9z87Jejw',
    },
    {
      id: 8,
      nome: "Phoebe Bridgers",
      ano: 2026,
      genero: 'Indie',
      imagem: require('../assets/lost.jpg'),
      review: "Melodia encantadora!",
      url: 'https://open.spotify.com/intl-pt/track/1GMPPheF4aMHMifOgp72eF?si=6f8c17cd888741e7',
    },
    {
      id: 10,
      nome: "Alanis Morisette",
      ano: 1995,
      genero: 'Rock',
      imagem: require('../assets/jagged.png'),
      review: "Melodia encantadora!",
      url: 'https://open.spotify.com/intl-pt/album/5Ap3F8CxjjsQKZGASDcHNA?si=kR5fL2z6QeyplSqvTSLqyQ',
    },
];

export default function Lista({navigation}){
    const criaItem =({item}) => (
        <TouchableOpacity
            style = {styles.listaItem}
            onPress = {() => 
            navigation.navigate('DetalhesAlbum',
                {albuns: item }
             )}
          >
        <Image source={item.imagem}
        style={styles.listaImagem}
        />
        <View style={styles.listaDetalhes}>
        <Text style={styles.textoForte}>Cód: <Text style={styles.textoNormal}>{item.id}</Text></Text>
       <Text style={styles.textoForte}>Nome: <Text style={styles.textoNormal}>{item.nome}</Text></Text>
       <Text style={styles.textoForte}>Ano: <Text style={styles.textoNormal}>{item.ano}</Text></Text>
       <Text style={styles.textoForte}>Gênero: <Text style={styles.textoNormal}>{item.genero}</Text></Text>
      </View>
        </TouchableOpacity>
    )
    return (
         <View style={styles.listaContainer}>


      <FlatList
        data={albuns}
        renderItem={criaItem}
        keyExtractor={item => item.id.toString()}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.conteudoFlatList}

      />

    </View>
    )
}

const styles = StyleSheet.create({
  listaContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  conteudoFlatList: {
    paddingHorizontal: 22,
    alignItems: 'center',
    flexGrow: 0,
  },
  listaItem: {
    backgroundColor: '#d8e4ed',
    marginRight: 18,
    padding: 18,
    borderRadius: 26,
    width: 265,
    height: 410,
    flexDirection: 'column',
    alignItems: 'center',
    borderTopWidth: 6,
    borderTopColor: '#673ab7',
    shadowColor: '#673ab7',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 5,
  },
  listaImagem: {
    width: 225,
    height: 225,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  listaDetalhes: {
    width: '100%',
    alignItems: 'flex-start',
    paddingHorizontal: 4,
  },
  textoForte: {
    fontWeight: '800',
    fontSize: 14,
    color: '#673ab7',
    marginBottom: 4,
  },
  textoNormal: {
    fontWeight: '600',
    color: '#222222',
  },
});