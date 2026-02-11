import { View, Text } from 'react-native'
import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext';

export default function AdminHome() {
  const logout = useContext(AppContext);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>A´rea do ADM</Text>
      <Text style={styles.subtitle}>Controle de Tickets</Text>
      <TouchableOpacity style={styles.button} onPress={() => logout()}>
        <Text style={styles.buttonText}>Sair Logout</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeighth: 'bold',
    marginBottom: 40,
    color: '#b71c1c',
  },
  subtitle: {
        fontSize: 18,
        marginBottom: 20,
        color: '#c62828',
  },
  button: {
    width: '80%',
    paddingVertical: 15,
    borderRadius:15,
    alignItems: 'center',
    elevation: 3,
    textShadowColor: '#000',
    textShadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius:2,
  },

  buttonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: 'bold',
    textTransform: "uppercase"
  },
});