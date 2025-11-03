import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  I18nManager,
} from "react-native";
import GradientBackground from "../components/GradientBackground";
import { useAppDispatch } from "../redux/hooks";
import { registerUser } from "../redux/slices/authSlice";
import { useSelector } from "react-redux";

const specializations = [
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Pediatrician",
];

const SignupScreen = () => {
  const dispatch=useAppDispatch()
   const t = useSelector((state:any) => state.i18n.translations);
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    password: "",
    confirm_password: "",
    user_type: "",
    specialization: "",
  });

  const [showTypeModal, setShowTypeModal] = useState(false);
  const [showSpecModal, setShowSpecModal] = useState(false);
 

  const setField = (key: string, value: string) =>
    setForm({ ...form, [key]: value });

  const onSubmit = async () => {
  try {
 const payload = {
  first_name: form.first_name,
  last_name: form.last_name,
  phone: form.phone,
  email: form.email,
  password: form.password,
  password_confirmation: form.confirm_password,  // mapping for API
  // user_type: form.user_type,
  // specialization: form.specialization,
};

    const result = await dispatch(registerUser(payload)).unwrap();
    Alert.alert("Success", "Account created!");
    // navigation.replace("Home");
  } catch (err) {
    console.log(err+'111')
    Alert.alert("Error", err as string);
  }
};


  return (
    <GradientBackground>
    <ScrollView contentContainerStyle={styles.container}>
        <Image
              source={require('../assets/images/logo.png')}
              style={{height:150,width:220,alignSelf:'center'}}
              />
            
      {/* <Text style={styles.title}>Create Account</Text> */}

      <TextInput
        style={styles.input}
        placeholder={t.first_name}
        value={form.first_name}
        onChangeText={(t) => setField("first_name", t)}
      />
      <TextInput
        style={styles.input}
        placeholder={t.last_name}
        value={form.last_name}
        onChangeText={(t) => setField("last_name", t)}
      />
      <TextInput
       style={{...styles.input,
                       textAlign: I18nManager.isRTL ? 'right' : 'left',
                       writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
                     }}
        placeholder={t.phone}
        keyboardType="phone-pad"
        value={form.phone}
        onChangeText={(t) => setField("phone", t)}
      />
      <TextInput
        style={styles.input}
        placeholder={t.email}
        keyboardType="email-address"
        autoCapitalize="none"
        value={form.email}
        onChangeText={(t) => setField("email", t)}
      />
      <TextInput
      style={{...styles.input,
                       textAlign: I18nManager.isRTL ? 'right' : 'left',
                       writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
                     }}
        placeholder={t.password}
        secureTextEntry
        value={form.password}
        onChangeText={(t) => setField("password", t)}
      />
      <TextInput
       style={{...styles.input,
                        textAlign: I18nManager.isRTL ? 'right' : 'left',
                        writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
                      }}
        placeholder={t.confrim_password}
        secureTextEntry
        value={form.confirm_password}
        onChangeText={(t) => setField("confirm_password", t)}
      />

      {/* USER TYPE SELECTOR */}
      <TouchableOpacity
        style={styles.selector}
        onPress={() => setShowTypeModal(true)}
      >
        <Text>
          {form.user_type ? form.user_type.toUpperCase() : t.select_user_type}
        </Text>
      </TouchableOpacity>

      {/* SPECIALIZATION only if DOCTOR */}
      {form.user_type === "doctor" && (
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setShowSpecModal(true)}
        >
          <Text>
            {form.specialization || t.select_specialization}
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity onPress={()=>{onSubmit()}} style={styles.button}>
        <Text style={styles.btnText}>{t.continue}</Text>
      </TouchableOpacity>

      {/* MODAL: USER TYPE */}
      <Modal transparent visible={showTypeModal} animationType="fade">
        <View style={styles.modalWrap}>
          <View style={styles.modalBox}>
            {["patient", "doctor"].map((i) => (
              <TouchableOpacity
                key={i}
                style={styles.modalItem}
                onPress={() => {
                  setField("user_type", i);
                  setShowTypeModal(false);
                }}
              >
                <Text style={{ fontSize: 18 }}>{i.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity onPress={() => setShowTypeModal(false)}>
              <Text style={{ textAlign: "center", marginTop: 10 }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* MODAL: SPECIALIZATION */}
      <Modal transparent visible={showSpecModal} animationType="fade">
        <View style={styles.modalWrap}>
          <View style={styles.modalBox}>
            {specializations.map((s) => (
              <TouchableOpacity
                key={s}
                style={styles.modalItem}
                onPress={() => {
                  setField("specialization", s);
                  setShowSpecModal(false);
                }}
              >
                <Text style={{ fontSize: 18 }}>{s}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity onPress={() => setShowSpecModal(false)}>
              <Text style={{ textAlign: "center", marginTop: 10 }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 ,},
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  selector: {
    borderWidth: 1,
    borderColor: "#bbb",
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
   logo: {
    width: 140,
    height: 140,
    resizeMode: "contain",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#3b82f6",
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
  },
  btnText: { color: "#fff", textAlign: "center", fontSize: 16 },
  modalWrap: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 25,
  },
  modalBox: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
  },
  modalItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
});

export default SignupScreen;
