import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import GradientBackground from '../components/GradientBackground';
import { forgotPassword } from '../redux/slices/authSlice';
import { useAppDispatch } from '../redux/hooks';

export default function ForgotPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState('');

  const dispatch=useAppDispatch()

  const handleSendOTP = async () => {
    if (!email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    navigation.navigate('ResetPassword',{email})

    // Simulate API call

 


  };

  return (
    <GradientBackground>
    <View style={styles.container}>
      <Text style={styles.title}>Forgot Password</Text>
      <Text style={styles.subtitle}>Enter your registered email</Text>

      <TextInput
        style={styles.input}
        placeholderTextColor={'white'}
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.button} onPress={handleSendOTP}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#555', marginBottom: 20 },
  input: {
    color:'white',
    borderWidth: 1,
    borderColor: '#5BA3D9',
    width: '100%',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    fontWeight:600
    
  },
  button: {
    backgroundColor: '#5BA3D9',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontSize: 18 },
});
function dispatch(arg0: any) {
  throw new Error('Function not implemented.');
}

