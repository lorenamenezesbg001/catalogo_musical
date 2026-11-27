import {StyleSheet, Text, View, TouchableOpacity} from 'react-native'

export default function Home({navigation}){
    return(
        <View style = {styles.container}>
            <Text style={styles.titulo}>
                Catálogo de álbuns
            </Text>
            <Text style = {styles.texto}>
                Veja álbuns disponíveis no nosso catálogo! :p
            </Text>
            <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate('Lista')}
            >
                <Text style = {styles.textoBotao}>
                    Ver álbuns
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
    style={styles.botao}
    onPress={() => navigation.navigate('Login')}
>
    <Text style={styles.textoBotao}>
        Sair
    </Text>
</TouchableOpacity>

        </View>
    )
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
    fontSize: 36,
    fontWeight: '900',
    color: '#673ab7',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -1,
  },
  texto: {
    fontSize: 16,
    color: '#555555',
    backgroundColor: '#d8e4ed',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 20,
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 40,
    overflow: 'hidden',
  },
  botao: {
    backgroundColor: '#673ab7',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#673ab7',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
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
});