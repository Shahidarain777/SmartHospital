import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import GradientBackground from "../components/GradientBackground";
import { useSelector } from "react-redux";

type AppointmentItem = {
  id: number;
  doctorName: string;
  specialization: string;
  date: string;
  time: string;
  status: "Pending" | "Done" | "Cancelled";
};

const appointments: AppointmentItem[] = [
  {
    id: 1,
    doctorName: "Dr. Ayesha Khan",
    specialization: "Cardiologist",
    date: "2025-02-20",
    time: "04:30 PM",
    status: "Done",
  },
  {
    id: 2,
    doctorName: "Dr. Imran Siddiqui",
    specialization: "Dermatologist",
    date: "2025-02-22",
    time: "11:00 AM",
    status: "Pending",
  },
  {
    id: 3,
    doctorName: "Dr. Sara Shaikh",
    specialization: "Pediatrician",
    date: "2025-02-25",
    time: "02:15 PM",
    status: "Cancelled",
  },
];

const MyAppointments = () => {
    const t = useSelector((state:any) => state.i18n.translations);
  const navigation = useNavigation<any>();

  const renderItem = ({ item }: { item: AppointmentItem }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("AppointmentDetails", { id: item.id })}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.doctorName}</Text>
        <Text style={styles.spec}>{item.specialization}</Text>
        <Text style={styles.date}>
          {item.date} — {item.time}
        </Text>
      </View>

      <Text
        style={[
          styles.status,
          item.status === "Done" && { color: "green" },
          item.status === "Pending" && { color: "orange" },
          item.status === "Cancelled" && { color: "red" },
        ]}
      >
        {item.status}
      </Text>
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
    <View style={styles.container}>
<Text style={styles.heading}>{t.appointments}</Text>
      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
    </GradientBackground>
  );
};

export default MyAppointments;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "transparent", padding: 16 ,paddingTop:40},
  heading: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
  card: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f9f9f9",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  name: { fontSize: 16, fontWeight: "bold" },
  spec: { fontSize: 14, color: "#666" },
  date: { fontSize: 13, color: "#444", marginTop: 4 },
  status: { fontSize: 14, fontWeight: "bold" },
});
