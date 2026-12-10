
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* BRAND */}
          <View style={styles.brand}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>D</Text>
            </View>

            <Text style={styles.brandName}>DebateTanaw</Text>
            <Text style={styles.tagline}>
              Debate Tournament Pairing System
            </Text>
          </View>

          {/* LOGIN FORM */}
          <View style={styles.form}>
            <Text style={styles.welcome}>Welcome Back!</Text>
            <Text style={styles.subtitle}>
              Sign in to access your account.
            </Text>

            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your username"
              placeholderTextColor="#858B99"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />

            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your password"
                placeholderTextColor="#858B99"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={styles.showPassword}>
                  {showPassword ? 'Hide' : 'Show'}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={() => {
                // API login will be connected next.
              }}
            >
              <Text style={styles.loginButtonText}>Sign In</Text>
            </TouchableOpacity>

            <Text style={styles.footer}>
              Secure access for DebateTanaw users.
            </Text>
          </View>

          {/* BOTTOM */}
          <Text style={styles.copyright}>
            © 2026 DebateTanaw. All rights reserved.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#101827',
  },
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 26,
    paddingVertical: 35,
  },
  brand: {
    alignItems: 'center',
    marginBottom: 45,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: '#C65D32',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: '900',
  },
  brandName: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  tagline: {
    color: '#AAB2C0',
    fontSize: 12,
    marginTop: 7,
  },
  form: {
    backgroundColor: '#1B2638',
    padding: 24,
    borderRadius: 20,
  },
  welcome: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
  },
  subtitle: {
    color: '#AAB2C0',
    fontSize: 13,
    marginTop: 8,
    marginBottom: 28,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 9,
  },
  input: {
    height: 52,
    backgroundColor: '#263449',
    borderRadius: 10,
    paddingHorizontal: 15,
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#35445A',
  },
  passwordContainer: {
    height: 52,
    backgroundColor: '#263449',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#35445A',
    marginBottom: 28,
  },
  passwordInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },
  showPassword: {
    color: '#E28A5F',
    fontWeight: '700',
    fontSize: 12,
    padding: 5,
  },
  loginButton: {
    height: 53,
    backgroundColor: '#C65D32',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  footer: {
    color: '#8994A5',
    textAlign: 'center',
    fontSize: 11,
    marginTop: 20,
  },
  copyright: {
    color: '#727E90',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 35,
  },
});
