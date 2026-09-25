import { StyleSheet, Text, View } from "react-native";

export default function Informacoes() {

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Sobre o aplicativo
      </Text>

      <Text style={styles.texto}>
        O aplicativo foi desenvolvido como um catálogo musical,
        reunindo informações sobre diferentes álbuns e artistas.
      </Text>

      <Text style={styles.texto}>
        O projeto utiliza recursos de navegação, listas e síntese
        de voz para proporcionar uma forma simples de consultar
        os conteúdos disponíveis.
      </Text>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    justifyContent: "center",

    padding: 25,

    backgroundColor: "#f5f5f5"

  },

  titulo: {

    fontSize: 28,

    fontWeight: "bold",

    textAlign: "center",

    marginBottom: 25

  },

  texto: {

    fontSize: 17,

    textAlign: "justify",

    lineHeight: 25,

    marginBottom: 20

  }

});