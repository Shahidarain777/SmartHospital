import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
  I18nManager
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useAppDispatch } from "../redux/hooks";
import { loginUser, setToken } from "../redux/slices/authSlice";
import GradientBackground from "../components/GradientBackground";
import PrimaryButton from "../components/Buttons/PrimaryButton";
import { useSelector } from "react-redux";
import { fetchTranslations } from "../redux/slices/i18nSlice";
import LanguagePicker from "../components/LanguagePicker";

const LoginScreen = ({ navigation }: any) => {
  const dispatch=useAppDispatch()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
    const [open, setOpen] = useState(false);
  // const current = useSelector((s: any) => s.i18n.language);
  

  const t = useSelector((state:any) => state.i18n.translations);

  useEffect(()=>{
    console.log('wwww',t.welcome_text)
  },[])

  

  const onLogin = async () => {
    // console.log("Login:", email, password);
    try {
    const data = await dispatch(loginUser({email,password})).unwrap();
    console.log("Login success", data);
  } catch (err:any) {
     console.log(err);
    // err is usually the payload from rejectWithValue
    const msg = err;
    Alert.alert('Failed',msg || 'Please log in again.');
  }
  };

  return (
    <GradientBackground>
   <View style={{marginTop:40,marginEnd:20}}>
      <LanguagePicker />
   </View>
           
     <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.container}>
    
     <Image
          source={require('../assets/images/logo.png')}
          style={{height:150,width:220,alignSelf:'center'}}
          />
        
          <Text style={styles.tagline}>{t.welcome_text}</Text>

          <TextInput
            style={styles.input}
            placeholder={t.email}
            placeholderTextColor="#ccc"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <TextInput
            style={{...styles.input,
                  textAlign: I18nManager.isRTL ? 'right' : 'left',
                  writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
                }}
            placeholder={t.password}
            placeholderTextColor="#ccc"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
           <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
            <Text style={styles.forgot}>{t.forgot_password}</Text>
          </TouchableOpacity>

          <PrimaryButton title={t.login|| "Login"} onPress={onLogin} />

          {/* <TouchableOpacity style={styles.button} >
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity> */}

          <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
            <Text style={styles.link}>{t.create_new_account||"Create a New Account"}</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
        </GradientBackground>
    
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  bg: { flex: 1 },
  overlay: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  logo: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 6,
  },
  tagline: {
    color: "#fff",
    textAlign: "center",
    marginBottom: 40,
    fontSize: 14,
    opacity: 0.9
  },
  input: {
    backgroundColor: "rgba(101, 101, 101, 0.3)",
    marginBottom: 14,
    borderRadius: 10,
    height: 48,
    paddingHorizontal: 14,
    color: "#fff",
    fontSize: 15,
  },
  button: {
    backgroundColor: "#ff4d4d",
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10
  },
  buttonText: { color: "#fff", fontSize: 17, fontWeight: "600" },
  forgot: { color: "#f60505ff", textAlign: "right", marginBottom: 18 },
  link: { color: "#fff", textAlign: "center", marginTop: 18 },
});
