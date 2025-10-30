import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ReportCard } from "../components/ReportCard";

export default function FeedScreen() {
  return (
    <View style={styles.container}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.title}>Reportes Recientes</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <ReportCard
          name="Ana García"
          location="Centro de la ciudad"
          time="Hace 2 horas"
          description="Problema con el alumbrado público en la calle principal."
          emoji="💡"
        />
        <ReportCard
          name="Carlos Mendoza"
          location="Parque Central"
          time="Hace 4 horas"
          description="Basura acumulada en los contenedores del parque."
          emoji="🗑️"
        />
        <ReportCard
          name="Laura Ruiz"
          location="Zona Norte"
          time="Hace 6 horas"
          description="Fuga de agua cerca del cruce principal."
          emoji="💧"
        />
      </ScrollView>

      {/* Botón flotante */}
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f9fc",
  },
  header: {
    backgroundColor: "#ffffff",
    paddingTop: 50,
    paddingBottom: 14,
    paddingHorizontal: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: "#007bff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  fabText: {
    color: "#fff",
    fontSize: 30,
    marginBottom: 2,
  },
});
