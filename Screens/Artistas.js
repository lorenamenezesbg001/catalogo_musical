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

    padding: 20,

    backgroundColor: "#f5f5f5"

  },

  titulo: {

    fontSize: 28,

    fontWeight: "bold",

    textAlign: "center",

    marginBottom: 5

  },

  subtitulo: {

    fontSize: 16,

    textAlign: "center",

    color: "#555",

    marginBottom: 20

  },

  item: {

    backgroundColor: "#d8e4ed",

    padding: 20,

    marginBottom: 12,

    borderRadius: 10,

    elevation: 2

  },

  nome: {

    fontSize: 19,

    fontWeight: "bold",

    marginBottom: 5

  },

  albuns: {

    fontSize: 15,

    color: "#555"

  }

});