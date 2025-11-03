import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, I18nManager } from 'react-native';
import GradientBackground from '../components/GradientBackground';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { changePassword, forgotPassword } from '../redux/slices/authSlice';
import PrimaryButton from '../components/Buttons/PrimaryButton';

export default function ResetPasswordScreen({ navigation, route }: any) {
    const { email ,change} = route.params;
    const dispatch =useAppDispatch(); 
    const { loading } = useAppSelector((state) => state.auth);
    const [current_password, setCurrentPassword] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

  const handleReset = async () => {
    if (!password || password.length < 6) {
      Alert.alert('Weak Password', 'Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Mismatch', 'Passwords do not match.');
      return;
    }

    // Alert.alert('Success', 'Password has been reset successfully!');
    // navigation.navigate('Login');

    if(change){
        if (!current_password) {
              Alert.alert('Current password is required.');
              return;
            }else{
                try {
                    await dispatch(changePassword({
                      current_password,
                      new_password:password,
                      password_confirmation: password,
                    })).unwrap();

                    Alert.alert("Success", "Password changed successfully");
                    navigation.goBack();

                  } catch (err:any) {
                   Alert.alert('Error', err?.toString() || 'Something went wrong');
                  }

            }
    }else{
  try {
        const res = await dispatch(forgotPassword({ email }))?.unwrap();
    
        // ✅ Only runs on success
        Alert.alert('OTP Sent', 'Check your email for the verification code.');
        navigation.navigate('OtpVerify', { email,password });
      } catch (err: any) {
        // ❌ Error from API
        Alert.alert('Error', err?.toString() || 'Something went wrong');
      }
    }
     
  };

  return (
    <GradientBackground>
    <View style={styles.container}>
     { change?<Text style={styles.title}>Change Password</Text>:<Text style={styles.title}>Reset Password</Text>}
      <Text style={styles.subtitle}>for {email}</Text>

    {change&&<TextInput
        style={styles.input}
        placeholderTextColor={'white'}
        placeholder="Old Password"
        secureTextEntry
        value={current_password}
        onChangeText={setCurrentPassword}
      />}

      <TextInput
        style={{...styles.input,
                         textAlign: I18nManager.isRTL ? 'right' : 'left',
                         writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
                       }}
        placeholderTextColor={'white'}
        placeholder="New Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={{...styles.input,
                         textAlign: I18nManager.isRTL ? 'right' : 'left',
                         writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
                       }}
        placeholderTextColor={'white'}
        placeholder="Confirm Password"
        secureTextEntry
        value={confirm}
        onChangeText={setConfirm}
      />

      {/* <TouchableOpacity style={styles.button} onPress={handleReset}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity> */}

        <PrimaryButton
          title={change?'Change':'Next'}
          onPress={handleReset}
          loading={loading}
        />
    </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#555', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#5BA3D9',
    width: '100%',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    color:'white',
    fontWeight:600
  },
  button: { backgroundColor: '#5BA3D9', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 8, marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 18 },
});
