import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const defaultProfile = require('../../assets/profile.png');

export default function HomeScreen({ onLogout, profileImage }) {
  const imageSource = profileImage || defaultProfile;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={imageSource} style={styles.avatar} />

        <Text style={styles.title}>Halo, Chalieta!</Text>
        <Text style={styles.subtitle}>Login berhasil.</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Nama</Text>
          <Text style={styles.infoText}>chalieta gabriella tangkau</Text>

          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoText}>chalietagabriella@gmail.com</Text>

          <Text style={styles.infoLabel}>Nomor HP</Text>
          <Text style={styles.infoText}>085811076136</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={onLogout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D6F1FF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 26,
    alignItems: 'center',
  },
  avatar: {
    width: 135,
    height: 135,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: '#4DA3D9',
    marginBottom: 22,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#2D3748',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 17,
    color: '#666',
  },
  infoBox: {
    width: '100%',
    backgroundColor: '#F7FAFC',
    borderRadius: 18,
    padding: 18,
    marginTop: 28,
  },
  infoLabel: {
    fontSize: 14,
    color: '#4DA3D9',
    fontWeight: '800',
    marginTop: 10,
  },
  infoText: {
    fontSize: 16,
    color: '#2D3748',
    marginTop: 4,
  },
  button: {
    marginTop: 30,
    backgroundColor: '#4DA3D9',
    paddingVertical: 15,
    paddingHorizontal: 45,
    borderRadius: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
});