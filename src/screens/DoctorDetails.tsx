import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet, Button } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import GradientBackground from "../components/GradientBackground";
import BackButton from "../components/Buttons/BackButton";
import { useSelector } from "react-redux";

type Doctor = {
  id: number;
  name: string;
  specialization: string;
  avatar: string;
};

type Props = NativeStackScreenProps<any, "DoctorDetails">;

const FIXED_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "12:00 PM",
  "03:00 PM",
  "05:00 PM",
  "07:00 PM",
];

const DoctorDetails: React.FC<Props> = ({ route }) => {
  const doctor: Doctor = route?.params?.doctor;

  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const t = useSelector((state:any) => state.i18n.translations);
  return (
     <GradientBackground>
      <View style={{top: 40,  flexDirection:'row',padding:10 ,marginBottom:40}}>
        <BackButton style={{}}/>
      </View>
    <View style={styles.container}>
      {/* Header Info */}
      <View style={styles.profileBox}>
        <Image source={{ uri: doctor.avatar }} style={styles.avatar} />
        <View style={{ flex: 1 ,}}>
          <Text style={styles.name}>{doctor.name}</Text>
          <Text style={styles.spec}>{doctor.specialization}</Text>
          <Text style={styles.info}>{t.fee}: 2000 PKR</Text>
          <Text style={styles.info}>{t.address}: Civil Hospital Sukkur</Text>
        </View>
      </View>

      {/* Time Slots */}
      <Text style={styles.sectionTitle}>{t.select_time}</Text>
      <View style={styles.timeGrid}>
        {FIXED_SLOTS.map((slot) => (
          <TouchableOpacity
            key={slot}
            onPress={() => setSelectedTime(slot)}
            style={[styles.timeBtn, selectedTime === slot && styles.timeBtnSelected]}
          >
            <Text style={[styles.timeTxt, selectedTime === slot && styles.timeTxtSelected]}>
              {slot}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Date Picker */}
      <Text style={styles.sectionTitle}>{t.select_date}</Text>
      <TouchableOpacity style={styles.dateBtn} onPress={() => setShowDatePicker(true)}>
        <Text style={styles.dateTxt}>{date.toDateString()}</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}

      {/* Confirm Button */}
      {selectedTime && (
        <TouchableOpacity
          style={styles.confirmBtn}
          onPress={() => console.log("Booked", doctor.name, date, selectedTime)}
        >
          <Text style={styles.confirmTxt}>{t.book_appointment}</Text>
        </TouchableOpacity>
      )}
    </View>
    </GradientBackground>
  );
};

export default DoctorDetails;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "transparent" },
  profileBox: { flexDirection: "row", marginBottom: 20,paddingBottom:20, alignItems: "center" ,borderBottomWidth:2,borderBottomColor:'white'},
  avatar: { width: 70, height: 70, borderRadius: 35, marginRight: 12 },
  name: { fontSize: 18, fontWeight: "bold" },
  spec: { color: "#FFF", marginBottom: 6 },
  info: { fontSize: 14, color: "#444" },
  sectionTitle: { marginTop: 15, fontWeight: "bold", fontSize: 16 },
  timeGrid: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  timeBtn: {
    width: "47%",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    margin: "1.5%",
    alignItems: "center",
  },
  timeBtnSelected: { backgroundColor: "#007bff22", borderColor: "#007bff" },
  timeTxt: { color: "#444" },
  timeTxtSelected: { color: "#ffcc00ff", fontWeight: "bold" },
  dateBtn: {
    padding: 14,
    backgroundColor: "#f3f3f3",
    borderRadius: 10,
    marginTop: 10,
  },
  dateTxt: { textAlign: "center", fontSize: 15 },
  confirmBtn: {
    backgroundColor: "blue",
    padding: 15,
    borderRadius: 10,
    position: "absolute",
    bottom: 20,
    left: 16,
    right: 16,
  },
  confirmTxt: { color: "#fff", textAlign: "center", fontSize: 16 },
});
