import { useState } from 'react';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [profileImage, setProfileImage] = useState(null);

  if (screen === 'home') {
    return (
      <HomeScreen
        profileImage={profileImage}
        onLogout={() => setScreen('login')}
      />
    );
  }

  if (screen === 'register') {
    return (
      <RegisterScreen
        goToLogin={() => setScreen('login')}
        setProfileImage={setProfileImage}
      />
    );
  }

  return (
    <LoginScreen
      goToRegister={() => setScreen('register')}
      onLogin={() => setScreen('home')}
    />
  );
}