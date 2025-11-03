import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { deleteAccount, logout, setToken } from '../redux/slices/authSlice';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import GradientBackground from '../components/GradientBackground';
import { useNavigation } from '@react-navigation/native';
import LanguagePicker from '../components/LanguagePicker';
import { useSelector } from 'react-redux';




const ProfileScreen = () => {
  const navigation =useNavigation<any>()
  const dispatch = useAppDispatch();
  const { user,loading } = useAppSelector((state) => state.auth);
  const t = useSelector((state:any) => state.i18n.translations);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => dispatch(logout()) },
      ]
    );
  };


  const changePassword=()=>{
    navigation.navigate('ResetPassword',{email:user?.email,change:true})
  }

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. Do you want to continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: async () => {
          

           await  dispatch(deleteAccount());
          dispatch(setToken(null))
            Alert.alert("Deleted", "Your account has been deleted.");
          }
        },
      ]
    );
  };

  return (
    <GradientBackground>
    <View style={styles.container}>
      <View style={{marginEnd:20}}>
            <LanguagePicker />
         </View>
      {/* <Text style={styles.title}>👤 Profile</Text> */}

      {/* USER INFO CARD (static for now) */}
      <View style={styles.card}>
        <Text style={styles.name}>{user?.first_name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      {/* LOGOUT BUTTON */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.btnText}>{t.logout}</Text>
      </TouchableOpacity>
       <TouchableOpacity style={styles.logoutBtn} onPress={changePassword}>
        <Text style={styles.btnText}>{t.change_password}</Text>
      </TouchableOpacity>

      {/* DELETE ACCOUNT BUTTON */}
      <TouchableOpacity style={styles.deleteBtn} onPress={handleDeleteAccount}>
        <Text style={styles.btnText}>{t.delete_my_account}</Text>
      </TouchableOpacity>
    </View>
    </GradientBackground>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: 'transparent' ,paddingTop:30},
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },

  card: {
    backgroundColor: '#f3f3f3',
    padding: 18,
    borderRadius: 10,
    marginBottom: 40,
    alignItems: 'center',
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  email: { fontSize: 14, color: '#666', marginTop: 4 },

  logoutBtn: {
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 15,
  },
  deleteBtn: {
    backgroundColor: 'red',
    padding: 14,
    borderRadius: 8,
  },
  btnText: { color: '#fff', textAlign: 'center', fontSize: 16 },
});
