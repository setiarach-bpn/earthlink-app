// App.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';

const App = () => {
  const handleSOS = () => {
    Alert.alert(
      "🚨 SOS AKTIF!",
      "Lokasi darurat akan dikirim ke kontak terdekat. Tetap tenang.",
      [
        {
          text: "Kirim Lokasi",
          onPress: () => Linking.openURL("geo:0,0?q=my+location")
        },
        { text: "Batal", style: "cancel" }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌍 EARTHLINK</Text>
      <Text style={styles.subtitle}>Save Lives. Offline. Free.</Text>

      <TouchableOpacity style={styles.sosButton} onPress={handleSOS}>
        <Text style={styles.sosText}>SOS</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Dibuat dengan hati untuk seluruh manusia di Bumi.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00FF00',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFF',
    marginBottom: 40,
    textAlign: 'center',
  },
  sosButton: {
    backgroundColor: '#FF0000',
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: '#FF0000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 20,
    elevation: 10,
  },
  sosText: {
    color: '#FFF',
    fontSize: 48,
    fontWeight: 'bold',
  },
  footer: {
    fontSize: 12,
    color: '#AAA',
    textAlign: 'center',
  },
});

export default App;
