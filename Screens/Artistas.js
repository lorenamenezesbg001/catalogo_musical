import { FlatList, StyleSheet, Text, View, TouchableOpacity } from "react-native";

import * as Speech from "expo-speech";

const artistas = [

  {id: "1", nome: "Olivia Rodrigo", albuns: "GUTS"},

  {id: "2", nome: "Laufey", albuns: "Bewitched: The Goddess Edition"},

  {id: "3", nome: "Lana del Rey", albuns: "Norman Fucking Rockwell!"},

  {id: "4", nome: "Hayley Williams", albuns: "Ego Death at a Bachelorette Party"},

  {id: "5", nome: "The Last Dinner Party", albuns: "From the Pyre"},

  {id: "6", nome: "Sabrina Carpenter", albuns: "emails i can't send"},

  {id: "7", nome: "Suki Waterhouse", albuns: "Loveland"},

  {id: "8", nome: "Phoebe Bridgers", albuns: "Lost Weekend"},

  {id: "9", nome: "Chappell Roan", albuns: "The Rise and Fall of a Midwest Princess"},

  {id: "10", nome: "Alanis Morissette", albuns: "Jagged Little Pill"},

  {id: '11', nome: 'Olivia Rodrigo', albuns: 'you seem pretty sad for a girl so in love'}

];

export default function Artistas({ navigation }) {

  const falar = (nome) => {

    Speech.speak(nome, {

      language: "en-US",

      pitch: 1.0,

      rate: 1.0

    });

  };

  const criaItem = ({ item }) => (

    <TouchableOpacity

      style={styles.item}

      onPress={() => {

        falar(item.nome);

        navigation.navigate("DetalhesArtistas", {
          artistas: item
        });

      }}

    >

      <Text style={styles.nome}>
        {item.nome}
      </Text>

      <Text style={styles.albuns}>
        Álbum: {item.albuns}
      </Text>

    </TouchableOpacity>

  );

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Artistas
      </Text>

      <Text style={styles.subtitulo}>
        Toque em um artista para ouvir seu nome
      </Text>

      <FlatList

        data={artistas}

        renderItem={criaItem}

        keyExtractor={item => item.id}

        showsVerticalScrollIndicator={false}

      />

    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 22,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#673ab7',
    textAlign: 'center',
    marginBottom: 4,
    letterSpacing: -0.6,
  },
  subtitulo: {
    fontSize: 13,
    textAlign: 'center',
    color: '#555555',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 22,
  },
  item: {
    backgroundColor: '#d8e4ed',
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginBottom: 14,
    borderTopLeftRadius: 22,
    borderBottomRightRadius: 22,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 8,
    borderLeftWidth: 6,
    borderLeftColor: '#673ab7',
    elevation: 3,
  },
  nome: {
    fontSize: 20,
    fontWeight: '900',
    color: '#222222',
    marginBottom: 4,
  },
  albuns: {
    fontSize: 14,
    color: '#673ab7',
    fontWeight: '700',
  },
});