import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ReportCardProps {
  name: string;
  location: string;
  time: string;
  description: string;
  emoji: string;
}

export const ReportCard: React.FC<ReportCardProps> = ({
  name,
  location,
  time,
  description,
  emoji,
}) => {
  const initial = name.charAt(0).toUpperCase();

  return (
    <View style={styles.card}>
      {/* Encabezado */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.location}>{location}</Text>
        </View>
        <Text style={styles.time}>{time}</Text>
      </View>

      {/* Imagen / Emoji */}
      <View style={styles.imageContainer}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>

      {/* Descripción */}
      <Text style={styles.description}>{description}</Text>

      {/* Botones */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>👍</Text>
          <Text style={styles.actionLabel}>Me gusta</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>💬</Text>
          <Text style={styles.actionLabel}>Comentar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>↗️</Text>
          <Text style={styles.actionLabel}>Compartir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e0ebff",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#3366ff",
    fontWeight: "700",
    fontSize: 16,
  },
  userInfo: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontWeight: "600",
    fontSize: 15,
  },
  location: {
    color: "#888",
    fontSize: 13,
  },
  time: {
    color: "#aaa",
    fontSize: 12,
  },
  imageContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f1f3f5",
    borderRadius: 12,
    height: 140,
    marginBottom: 8,
  },
  emoji: {
    fontSize: 42,
  },
  description: {
    fontSize: 14,
    color: "#444",
    marginBottom: 10,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 8,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionText: {
    fontSize: 16,
    marginRight: 5,
  },
  actionLabel: {
    fontSize: 13,
    color: "#555",
  },
});
