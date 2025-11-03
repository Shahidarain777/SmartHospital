import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import GradientBackground from '../components/GradientBackground';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import PrimaryButton from '../components/Buttons/PrimaryButton';
import { resetPasswordOTP } from '../redux/slices/authSlice';

const OtpVerifyScreen = ({ navigation , route }: any) => {
  const { email,name,password } = route.params;1234
  const { loading } = useAppSelector((state) => state.auth);
  const dispatch =useAppDispatch(); 
  const [token, setOtp] = useState(['', '', '', '','','']);
  const inputs = useRef<TextInput[]>([]);

  const handleChange = (text: string, index: number) => {
  // If deleting (text becomes empty)
  if (text === '') {
    const newOtp = [...token];
    newOtp[index] = '';
    setOtp(newOtp);
    // move focus back
    if (index > 0) {
      inputs.current[index - 1]?.focus();
    }
    return;
  }

  // Normal typing forward
  const newOtp = [...token];
  newOtp[index] = text;
  setOtp(newOtp);

  if (index < token.length - 1) {
    inputs.current[index + 1]?.focus();
  }
};


  const handleVerify = () => {
    const enteredOtp = token.join('');
    if (enteredOtp.length < 6) {
      Alert.alert('Incomplete OTP', 'Please enter all 6 digits');
      return;
    }

    handleReset(enteredOtp)
   
      // if(name){
      //      Alert.alert('Success', 'OTP Verified!');
      //  navigation.replace('Login');
      // }else{
      //    navigation.navigate('ResetPassword', { email });
        
      // }
     
    
  };



const handleReset = async (token:string) => {
  console.log(token)
  try {
    await dispatch(resetPasswordOTP({
      token,
      password,
      password_confirmation: password
    })).unwrap();

    Alert.alert('Success', 'Password has been reset');
    navigation.navigate('Login');
  } catch (err) {
    console.log('here error');
     console.log(err)
    Alert.alert('Error', err as string);
  }
};

  // const handleResend = () => {
  //   Alert.alert('OTP Sent', 'A new verification code has been sent to your email.');
  // };

  const inputRef = useRef<TextInput>(null);
  return (
    <GradientBackground>
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
        
      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.subtitle}>A 6-digit code has been sent to your email</Text>

     <View style={styles.otpContainer}>
        {token.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              if (ref) inputs.current[index] = ref;
            }}
            style={styles.otpInput}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleChange(text.replace(/[^0-9]/g, ''), index)}
            // onKeyPress={(e) => handleKeyPress(e, index)}
            textAlign="center"
          />
        ))}
      </View>

      {/* <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
        <Text style={styles.verifyText}>Verify OTP</Text>
      </TouchableOpacity> */}

       <PrimaryButton
        title="Next"
        onPress={handleVerify}
        loading={loading}
      />

      {/* <TouchableOpacity onPress={handleVerify}>
        <Text style={styles.resendText}>Resend Code</Text>
      </TouchableOpacity> */}
     
    </KeyboardAvoidingView>
     </GradientBackground>
  );
};

export default OtpVerifyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#f0f0f0',
    textAlign: 'center',
    marginBottom: 30,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '96%',
    marginBottom: 30,
  },
  otpInput: {
    backgroundColor: '#fff',
    width: 55,
    height: 55,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    shadowColor: '#5DC4B8',
    shadowOpacity: 0.3,
    marginEnd:2,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  verifyButton: {
    backgroundColor: '#FF7043',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  verifyText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  resendText: {
    color: '#fff',
    marginTop: 20,
    textDecorationLine: 'underline',
  },
});

