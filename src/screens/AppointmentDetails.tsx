import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import GradientBackground from "../components/GradientBackground";
import BackButton from "../components/Buttons/BackButton";
import { useSelector } from "react-redux";

type Appointment = {
  id: number;
  doctorName: string;
  specialization: string;
  date: string;
  time: string;
  address: string;
  fee: number;
  status: "Pending" | "Done" | "Cancelled";
  prescription?: string;
};

const appointment: Appointment = {
  id: 1,
  doctorName: "Dr. Ayesha Khan",
  specialization: "Cardiologist",
  date: "2025-02-20",
  time: "04:30 PM",
  address: "Civil Hospital Sukkur",
  fee: 2000,
  status: "Done",
  prescription:
    "Tablet Panadol 500mg twice a day after meal for 5 days.\nDrink more water and take rest.",
};

const AppointmentDetails = () => {
  const t = useSelector((state:any) => state.i18n.translations);
  return (
    <GradientBackground>
        <View style={{top: 40,  flexDirection:'row',padding:10 ,marginBottom:40}}>
              <BackButton style={{}}/>
              
            </View>
    <ScrollView style={styles.container}>
    
      <Text style={styles.heading}>{t.appointment_details}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>{t.doctor}</Text>
        <Text style={styles.value}>{appointment.doctorName}</Text>

        <Text style={styles.label}>{t.specialization}</Text>
        <Text style={styles.value}>{appointment.specialization}</Text>

        <Text style={styles.label}>{t.date_time}</Text>
        <Text style={styles.value}>
          {appointment.date} — {appointment.time}
        </Text>

        <Text style={styles.label}>{t.address}</Text>
        <Text style={styles.value}>{appointment.address}</Text>

        <Text style={styles.label}>{t.fee}</Text>
        <Text style={styles.value}>Rs. {appointment.fee}</Text>

        <Text style={styles.label}>{t.status}</Text>
        <Text
          style={[
            styles.value,
            appointment.status === "Done" && { color: "green" },
            appointment.status === "Pending" && { color: "orange" },
            appointment.status === "Cancelled" && { color: "red" },
          ]}
        >
          {appointment.status}
        </Text>
      </View>

      <Text style={[styles.heading, { marginTop: 20 }]}>Prescription</Text>

      <View style={styles.card}>
        {appointment.status !== "Done" ? (
          <Text style={{ color: "gray" }}>Prescription is not available yet.</Text>
        ) : (
          <Text style={styles.value}>{appointment.prescription}</Text>
        )}
      </View>
    </ScrollView>
    </GradientBackground>
  );
};

export default AppointmentDetails;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "transparent", padding: 16 },
  heading: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  card: {
    backgroundColor: "#f9f9f9",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
  },
  label: { fontSize: 14, fontWeight: "600", color: "#555", marginTop: 6 },
  value: { fontSize: 16, fontWeight: "500", marginBottom: 4 },
});
