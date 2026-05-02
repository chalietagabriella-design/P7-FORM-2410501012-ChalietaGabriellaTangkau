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
} from 'react-native';
import { useFormik } from 'formik';
import FormInput from '../components/FormInput';
import { LoginSchema } from '../utils/validationSchemas';

export default function LoginScreen({ goToRegister, onLogin }) {
  const formik = useFormik({
    initialValues: {
      email: 'chalietagabriella@gmail.com',
      password: '',
    },
    validationSchema: LoginSchema,
    onSubmit: values => {
      if (
        values.email === 'chalietagabriella@gmail.com' &&
        values.password === 'Password123'
      ) {
        onLogin();
      } else {
        formik.setFieldError('email', 'Email atau password salah');
      }
    },
  });

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Login</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Selamat Datang</Text>
          <Text style={styles.subtitle}>Silakan login untuk melanjutkan</Text>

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
            label="Password"
            placeholder="Masukkan password"
            secureTextEntry
            value={formik.values.password}
            onChangeText={formik.handleChange('password')}
            onBlur={formik.handleBlur('password')}
            error={formik.errors.password}
            touched={formik.touched.password}
          />

          <TouchableOpacity style={styles.button} onPress={formik.handleSubmit}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          <View style={styles.bottomTextWrapper}>
            <Text style={styles.bottomText}>Belum punya akun? </Text>
            <TouchableOpacity onPress={goToRegister}>
              <Text style={styles.linkText}>Daftar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.demoBox}>
            <Text style={styles.demoTitle}>Akun Demo</Text>
            <Text style={styles.demoText}>Email: chalietagabriella@gmail.com</Text>
            <Text style={styles.demoText}>Password: Password123</Text>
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  container: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: '#2D3748',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 17,
    color: '#666',
    textAlign: 'center',
    marginBottom: 45,
  },
  button: {
    height: 60,
    backgroundColor: '#4DA3D9',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  bottomTextWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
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
  demoBox: {
    marginTop: 45,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  demoTitle: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 12,
    color: '#2D3748',
  },
  demoText: {
    fontSize: 15,
    color: '#666',
    marginBottom: 4,
  },
});