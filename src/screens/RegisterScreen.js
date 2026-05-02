import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
  Image,
  Alert,
} from 'react-native';
import { useState } from 'react';
import { useFormik } from 'formik';
import * as ImagePicker from 'expo-image-picker';
import FormInput from '../components/FormInput';
import { RegisterSchema } from '../utils/validationSchemas';

const defaultProfile = require('../../assets/profile.png');

export default function RegisterScreen({ goToLogin, setProfileImage }) {
  const [localProfileImage, setLocalProfileImage] = useState(defaultProfile);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Izin Ditolak', 'Izinkan akses galeri terlebih dahulu.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setLocalProfileImage({ uri: result.assets[0].uri });
      setProfileImage({ uri: result.assets[0].uri });
    }
  };

  const formik = useFormik({
    initialValues: {
      name: 'chalieta gabriella tangkau',
      email: 'chalietagabriella@gmail.com',
      phone: '085811076136',
      password: '',
      confirmPassword: '',
    },
    validationSchema: RegisterSchema,
    onSubmit: () => {
      if (!localProfileImage) {
        Alert.alert('Foto Profil', 'Silakan pilih foto profil terlebih dahulu.');
        return;
      }

      setProfileImage(localProfileImage);
      Alert.alert('Berhasil', 'Akun berhasil didaftarkan!');
      goToLogin();
    },
  });

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={goToLogin} style={styles.backWrapper}>
            <Text style={styles.backText}>‹ Login</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Daftar Akun</Text>

          <View style={styles.emptyBox} />
        </View>

        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity style={styles.photoWrapper} onPress={pickImage}>
            <Image source={localProfileImage} style={styles.photo} />
          </TouchableOpacity>

          <Text style={styles.photoText}>Ketuk untuk ganti foto profil</Text>

          <FormInput
            label="Nama Lengkap"
            value={formik.values.name}
            onChangeText={formik.handleChange('name')}
            onBlur={formik.handleBlur('name')}
            error={formik.errors.name}
            touched={formik.touched.name}
          />

          <FormInput
            label="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={formik.values.email}
            onChangeText={formik.handleChange('email')}
            onBlur={formik.handleBlur('email')}
            error={formik.errors.email}
            touched={formik.touched.email}
          />

          <FormInput
            label="Nomor HP"
            keyboardType="phone-pad"
            value={formik.values.phone}
            onChangeText={formik.handleChange('phone')}
            onBlur={formik.handleBlur('phone')}
            error={formik.errors.phone}
            touched={formik.touched.phone}
          />

          <FormInput
            label="Password"
            placeholder="Minimal 8 karakter"
            secureTextEntry
            value={formik.values.password}
            onChangeText={formik.handleChange('password')}
            onBlur={formik.handleBlur('password')}
            error={formik.errors.password}
            touched={formik.touched.password}
          />

          <FormInput
            label="Konfirmasi Password"
            placeholder="Ulangi password"
            secureTextEntry
            value={formik.values.confirmPassword}
            onChangeText={formik.handleChange('confirmPassword')}
            onBlur={formik.handleBlur('confirmPassword')}
            error={formik.errors.confirmPassword}
            touched={formik.touched.confirmPassword}
          />

          <TouchableOpacity style={styles.button} onPress={formik.handleSubmit}>
            <Text style={styles.buttonText}>Daftar</Text>
          </TouchableOpacity>

          <View style={styles.bottomTextWrapper}>
            <Text style={styles.bottomText}>Sudah punya akun? </Text>
            <TouchableOpacity onPress={goToLogin}>
              <Text style={styles.linkText}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  header: {
    height: 95,
    paddingTop: 45,
    backgroundColor: '#7EC8E3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  backWrapper: {
    width: 80,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },
  emptyBox: {
    width: 80,
  },
  container: {
    padding: 24,
    paddingBottom: 40,
  },
  photoWrapper: {
    alignSelf: 'center',
    marginTop: 20,
    borderWidth: 4,
    borderColor: '#4DA3D9',
    borderRadius: 80,
    overflow: 'hidden',
  },
  photo: {
    width: 135,
    height: 135,
    borderRadius: 70,
  },
  photoText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 14,
    marginBottom: 28,
  },
  button: {
    height: 60,
    backgroundColor: '#4DA3D9',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  bottomTextWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 26,
  },
  bottomText: {
    fontSize: 16,
    color: '#666',
  },
  linkText: {
    fontSize: 16,
    color: '#4DA3D9',
    fontWeight: '800',
  },
});