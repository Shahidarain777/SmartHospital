import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  ListRenderItem,
  I18nManager
} from "react-native";
import GradientBackground from "../components/GradientBackground";
import { useSelector } from "react-redux";

type Doctor = {
  id: number;
  name: string;
  specialization: string;
  avatar: string;
};

const doctorsList: Doctor[] = [
  { id: 1, name: "Dr. Ayesha Khan", specialization: "General Physician", avatar: "https://i.pravatar.cc/100?img=1" },
  { id: 2, name: "Dr. Imran Siddiqui", specialization: "Cardiologist", avatar: "https://i.pravatar.cc/100?img=2" },
  { id: 3, name: "Dr. Sara Shaikh", specialization: "Dermatologist", avatar: "https://i.pravatar.cc/100?img=3" },
  { id: 4, name: "Dr. Kamran Ali", specialization: "Pediatrician", avatar: "https://i.pravatar.cc/100?img=4" },
];

const HomeScreen = ({navigation}:any) => {
  
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
    const t = useSelector((state:any) => state.i18n.translations);

  const renderItem: ListRenderItem<Doctor> = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, selectedDoctor?.id === item.id && styles.selectedCard]}
      onPress={() => setSelectedDoctor(item)}
    >
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.spec}>{item.specialization}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
     <GradientBackground>
    <View style={styles.container}>
      <Text style={styles.heading}>{t.select_a_doctor}</Text>

      <FlatList
        data={doctorsList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {selectedDoctor && (
       <TouchableOpacity
  style={styles.confirmBtn}
  onPress={() => navigation.navigate('DoctorDetails', { doctor: selectedDoctor })}
>
  <View
    style={{
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      // justifyContent: I18nManager.isRTL ? 'flex-end' : 'flex-start',
      justifyContent:'center',
      alignItems: 'center',
      // textAlign:'center'
    }}
  >
    <Text
      style={{
        writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
        // textAlign: I18nManager.isRTL ? 'right' : 'left',
        color: '#fff',
        fontSize: 16,
      }}
    >
      {t.continue_with}
    </Text>

    <Text
      style={{
        writingDirection: 'ltr',
        marginLeft: I18nManager.isRTL ? 0 : 5,
        marginRight: I18nManager.isRTL ? 5 : 0,
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
      }}
    >
      {selectedDoctor.name}
    </Text>
  </View>
</TouchableOpacity>

      )}
    </View>
    </GradientBackground>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "transparent", padding: 16 ,paddingTop:30},
  heading: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
    backgroundColor: "#f9f9f9",
  },
  selectedCard: { borderColor: "blue", backgroundColor: "#e9f0ff" },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  name: { fontSize: 16, fontWeight: "bold" },
  spec: { fontSize: 14, color: "#777" },
  confirmBtn: {
    position: "absolute",
    bottom: 20,
    left: 16,
    right: 16,
    padding: 14,
    borderRadius: 10,
    backgroundColor: "blue",
  },
  confirmTxt: { color: "#fff", fontSize: 16, textAlign: "center" },
});
