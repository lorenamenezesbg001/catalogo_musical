import { StyleSheet, Text, View } from "react-native";

export default function SobreOTema() {

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Sobre o tema
      </Text>

      <Text style={styles.texto}>
        A música é uma forma de expressão artística presente
        em diferentes culturas e períodos históricos.
      </Text>

      <Text style={styles.texto}>
        Os artistas utilizam diferentes gêneros e estilos
        musicais para produzir obras que podem representar
        sentimentos, experiências e diferentes contextos.
      </Text>

      <Text style={styles.texto}>
        Neste aplicativo, o tema é apresentado por meio de
        um catálogo de álbuns e artistas, permitindo consultar
        informações sobre diferentes trabalhos musicais.
      </Text>

    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 30,
    fontWeight: '900',
    color: '#673ab7',
    textAlign: 'center',
    marginBottom: 24,
    letterSpacing: -0.5,
  },
  texto: {
    fontSize: 16,
    color: '#222222',
    backgroundColor: '#d8e4ed',
    padding: 20,
    borderTopLeftRadius: 22,
    borderBottomRightRadius: 22,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 8,
    borderLeftWidth: 5,
    borderLeftColor: '#673ab7',
    textAlign: 'justify',
    lineHeight: 24,
    marginBottom: 16,
    overflow: 'hidden',
  },
});